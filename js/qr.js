// SMART WALL · LOCAL QR CODE GENERATOR (ISO/IEC 18004 · ECC LEVEL M · BYTE MODE)
// 100% local en SVG sin llamadas a servicios externos (compatible Safari iOS 12.5.7)

(function(global) {
  'use strict';

  var SmartWall = global.SmartWall = global.SmartWall || {};

  // Versiones 1 a 10 en ECC Nivel M (15% recuperación):
  // [totalCodewords, ecCodewordsPerBlock, numBlocksGroup1, dataPerBlockGroup1, numBlocksGroup2, dataPerBlockGroup2]
  var VERSION_TABLE_M = [
    null,
    [26, 10, 1, 16, 0, 0],
    [44, 16, 1, 28, 0, 0],
    [70, 26, 1, 44, 0, 0],
    [100, 18, 2, 32, 0, 0],
    [134, 24, 2, 43, 0, 0],
    [172, 16, 4, 27, 0, 0],
    [196, 18, 4, 31, 0, 0],
    [242, 22, 2, 38, 2, 39],
    [292, 22, 3, 36, 2, 37],
    [346, 26, 4, 43, 1, 44]
  ];

  var ALIGNMENT_COORDS = [
    null,
    [],
    [6, 18],
    [6, 22],
    [6, 26],
    [6, 30],
    [6, 34],
    [6, 22, 38],
    [6, 24, 42],
    [6, 26, 46],
    [6, 28, 50]
  ];

  // Tablas GF(256) con polinomio primitivo 0x11d
  var GF_EXP = new Uint8Array(512);
  var GF_LOG = new Uint8Array(256);
  (function initGalois() {
    var x = 1;
    for (var i = 0; i < 255; i++) {
      GF_EXP[i] = x;
      GF_LOG[x] = i;
      x <<= 1;
      if (x & 0x100) x ^= 0x11d;
    }
    for (var j = 255; j < 512; j++) {
      GF_EXP[j] = GF_EXP[j - 255];
    }
  })();

  function gfMul(a, b) {
    if (a === 0 || b === 0) return 0;
    return GF_EXP[GF_LOG[a] + GF_LOG[b]];
  }

  function rsGeneratorPoly(degree) {
    var poly = new Uint8Array(degree);
    poly[degree - 1] = 1;
    var root = 1;
    for (var i = 0; i < degree; i++) {
      for (var j = 0; j < degree; j++) {
        poly[j] = gfMul(poly[j], root);
        if (j + 1 < degree) {
          poly[j] ^= poly[j + 1];
        }
      }
      root = gfMul(root, 2);
    }
    return poly;
  }

  function rsRemainder(data, degree) {
    var gen = rsGeneratorPoly(degree);
    var rem = new Uint8Array(degree);
    for (var i = 0; i < data.length; i++) {
      var factor = data[i] ^ rem[0];
      for (var k = 0; k < degree - 1; k++) {
        rem[k] = rem[k + 1];
      }
      rem[degree - 1] = 0;
      for (var j = 0; j < degree; j++) {
        rem[j] ^= gfMul(gen[j], factor);
      }
    }
    return rem;
  }

  function toUtf8Bytes(str) {
    var s = String(str || '');
    if (typeof TextEncoder !== 'undefined') {
      return new TextEncoder().encode(s);
    }
    var enc = unescape(encodeURIComponent(s));
    var arr = new Uint8Array(enc.length);
    for (var i = 0; i < enc.length; i++) arr[i] = enc.charCodeAt(i);
    return arr;
  }

  function pickVersion(byteLen) {
    for (var v = 1; v <= 10; v++) {
      var info = VERSION_TABLE_M[v];
      var dataCodewords = info[2] * info[3] + info[4] * info[5];
      var headerBits = 4 + (v >= 10 ? 16 : 8);
      var maxBytes = Math.floor((dataCodewords * 8 - headerBits) / 8);
      if (byteLen <= maxBytes) return v;
    }
    throw new Error('Texto demasiado largo para QR local');
  }

  function encodeCodewords(version, payloadBytes) {
    var info = VERSION_TABLE_M[version];
    var ecPerBlock = info[1];
    var g1Blocks = info[2], g1Data = info[3];
    var g2Blocks = info[4], g2Data = info[5];
    var totalData = g1Blocks * g1Data + g2Blocks * g2Data;

    var bits = [];
    function pushBits(val, count) {
      for (var i = count - 1; i >= 0; i--) {
        bits.push((val >>> i) & 1);
      }
    }

    // Modo Byte: 0100
    pushBits(0x4, 4);
    pushBits(payloadBytes.length, version >= 10 ? 16 : 8);
    for (var b = 0; b < payloadBytes.length; b++) {
      pushBits(payloadBytes[b], 8);
    }

    var capacityBits = totalData * 8;
    var term = Math.min(4, capacityBits - bits.length);
    pushBits(0, term);
    while (bits.length % 8 !== 0) bits.push(0);

    var dataBytes = new Uint8Array(totalData);
    var byteIdx = 0;
    for (var i = 0; i < bits.length; i += 8) {
      var val = 0;
      for (var k = 0; k < 8; k++) val = (val << 1) | bits[i + k];
      dataBytes[byteIdx++] = val;
    }

    var padToggle = 0;
    while (byteIdx < totalData) {
      dataBytes[byteIdx++] = padToggle === 0 ? 0xec : 0x11;
      padToggle ^= 1;
    }

    var dataBlocks = [];
    var ecBlocks = [];
    var offset = 0;
    var totalBlocks = g1Blocks + g2Blocks;
    for (var blk = 0; blk < totalBlocks; blk++) {
      var blkLen = blk < g1Blocks ? g1Data : g2Data;
      var slice = dataBytes.subarray(offset, offset + blkLen);
      offset += blkLen;
      dataBlocks.push(slice);
      ecBlocks.push(rsRemainder(slice, ecPerBlock));
    }

    var result = [];
    var maxDataLen = Math.max(g1Data, g2Data);
    for (var col = 0; col < maxDataLen; col++) {
      for (var d = 0; d < totalBlocks; d++) {
        if (col < dataBlocks[d].length) {
          result.push(dataBlocks[d][col]);
        }
      }
    }
    for (var ecol = 0; ecol < ecPerBlock; ecol++) {
      for (var e = 0; e < totalBlocks; e++) {
        result.push(ecBlocks[e][ecol]);
      }
    }
    return result;
  }

  function createMatrix(version, codewords) {
    var size = version * 4 + 17;
    var modules = [];
    var isFunc = [];
    for (var r = 0; r < size; r++) {
      modules.push(new Uint8Array(size));
      isFunc.push(new Uint8Array(size));
    }

    function setFunctionModule(row, col, dark) {
      if (row < 0 || row >= size || col < 0 || col >= size) return;
      modules[row][col] = dark ? 1 : 0;
      isFunc[row][col] = 1;
    }

    function drawFinder(top, left) {
      for (var dy = -1; dy <= 7; dy++) {
        for (var dx = -1; dx <= 7; dx++) {
          var xx = left + dx, yy = top + dy;
          if (xx < 0 || xx >= size || yy < 0 || yy >= size) continue;
          var inOuter = dx >= 0 && dx <= 6 && dy >= 0 && dy <= 6 && (dx === 0 || dx === 6 || dy === 0 || dy === 6);
          var inCenter = dx >= 2 && dx <= 4 && dy >= 2 && dy <= 4;
          setFunctionModule(yy, xx, inOuter || inCenter);
        }
      }
    }

    drawFinder(0, 0);
    drawFinder(0, size - 7);
    drawFinder(size - 7, 0);

    // Timing patterns
    for (var t = 8; t < size - 8; t++) {
      setFunctionModule(6, t, t % 2 === 0);
      setFunctionModule(t, 6, t % 2 === 0);
    }

    // Alignment patterns
    var coords = ALIGNMENT_COORDS[version];
    for (var ay = 0; ay < coords.length; ay++) {
      for (var ax = 0; ax < coords.length; ax++) {
        if ((ax === 0 && ay === 0) ||
            (ax === 0 && ay === coords.length - 1) ||
            (ax === coords.length - 1 && ay === 0)) {
          continue;
        }
        var cy = coords[ay], cx = coords[ax];
        for (var dy = -2; dy <= 2; dy++) {
          for (var dx = -2; dx <= 2; dx++) {
            setFunctionModule(cy + dy, cx + dx, Math.max(Math.abs(dx), Math.abs(dy)) !== 1);
          }
        }
      }
    }

    // Dark module & reserve format info slots
    setFunctionModule(size - 8, 8, true);
    for (var fi = 0; fi < 9; fi++) {
      if (fi !== 6) {
        if (!isFunc[8][fi]) setFunctionModule(8, fi, false);
        if (!isFunc[fi][8]) setFunctionModule(fi, 8, false);
      }
    }
    for (var fj = 0; fj < 8; fj++) {
      setFunctionModule(8, size - 1 - fj, false);
      if (fj < 7) setFunctionModule(size - 1 - fj, 8, false);
    }

    // Version information (V >= 7)
    if (version >= 7) {
      var vRem = version;
      for (var vi = 0; vi < 12; vi++) {
        vRem = (vRem << 1) ^ ((vRem >>> 11) * 0x1f25);
      }
      var vBits = (version << 12) | vRem;
      for (var vb = 0; vb < 18; vb++) {
        var bit = ((vBits >>> vb) & 1) === 1;
        var a = vb % 3;
        var b = Math.floor(vb / 3);
        setFunctionModule(b, size - 11 + a, bit);
        setFunctionModule(size - 11 + a, b, bit);
      }
    }

    // Zig-zag data placement
    var bitIdx = 0;
    var totalBits = codewords.length * 8;
    for (var right = size - 1; right >= 1; right -= 2) {
      if (right === 6) right = 5;
      for (var vert = 0; vert < size; vert++) {
        for (var j = 0; j < 2; j++) {
          var col = right - j;
          var upward = ((right + 1) & 2) === 0;
          var row = upward ? (size - 1 - vert) : vert;
          if (!isFunc[row][col] && bitIdx < totalBits) {
            var cw = codewords[bitIdx >>> 3];
            var bitVal = (cw >>> (7 - (bitIdx & 7))) & 1;
            modules[row][col] = bitVal;
            bitIdx++;
          }
        }
      }
    }

    function drawFormatBits(mask) {
      // ECC Level M indicator = 00 (0)
      var data5 = (0 << 3) | mask;
      var rem = data5;
      for (var i = 0; i < 10; i++) {
        rem = (rem << 1) ^ ((rem >>> 9) * 0x537);
      }
      var bits15 = ((data5 << 10) | rem) ^ 0x5412;

      function fbit(idx) {
        return ((bits15 >>> idx) & 1) === 1;
      }

      // Copia 1: esquina superior izquierda
      for (var k = 0; k <= 5; k++) setFunctionModule(k, 8, fbit(k));
      setFunctionModule(7, 8, fbit(6));
      setFunctionModule(8, 8, fbit(7));
      setFunctionModule(8, 7, fbit(8));
      for (var m = 9; m < 15; m++) setFunctionModule(8, 14 - m, fbit(m));

      // Copia 2: superior derecha + inferior izquierda
      for (var p = 0; p < 8; p++) setFunctionModule(8, size - 1 - p, fbit(p));
      for (var q = 8; q < 15; q++) setFunctionModule(size - 15 + q, 8, fbit(q));
      setFunctionModule(size - 8, 8, true);
    }

    function maskBit(mask, r, c) {
      switch (mask) {
        case 0: return (r + c) % 2 === 0;
        case 1: return r % 2 === 0;
        case 2: return c % 3 === 0;
        case 3: return (r + c) % 3 === 0;
        case 4: return (Math.floor(r / 2) + Math.floor(c / 3)) % 2 === 0;
        case 5: return ((r * c) % 2) + ((r * c) % 3) === 0;
        case 6: return (((r * c) % 2) + ((r * c) % 3)) % 2 === 0;
        case 7: return (((r + c) % 2) + ((r * c) % 3)) % 2 === 0;
        default: return false;
      }
    }

    function applyMask(mask) {
      for (var y = 0; y < size; y++) {
        for (var x = 0; x < size; x++) {
          if (!isFunc[y][x] && maskBit(mask, y, x)) {
            modules[y][x] ^= 1;
          }
        }
      }
    }

    function penaltyScore() {
      var score = 0;
      var darkCount = 0;

      // Regla 1 (filas y columnas con >=5 iguales seguidos)
      for (var y = 0; y < size; y++) {
        var runRow = 1;
        var runCol = 1;
        for (var x = 0; x < size; x++) {
          if (modules[y][x]) darkCount++;
          if (x > 0) {
            if (modules[y][x] === modules[y][x - 1]) {
              runRow++;
              if (runRow === 5) score += 3;
              else if (runRow > 5) score += 1;
            } else {
              runRow = 1;
            }
            if (modules[x][y] === modules[x - 1][y]) {
              runCol++;
              if (runCol === 5) score += 3;
              else if (runCol > 5) score += 1;
            } else {
              runCol = 1;
            }
          }
        }
      }

      // Regla 2 (bloques 2x2)
      for (var r2 = 0; r2 < size - 1; r2++) {
        for (var c2 = 0; c2 < size - 1; c2++) {
          var v = modules[r2][c2];
          if (v === modules[r2][c2 + 1] && v === modules[r2 + 1][c2] && v === modules[r2 + 1][c2 + 1]) {
            score += 3;
          }
        }
      }

      // Regla 4 (balance claro/oscuro)
      var total = size * size;
      var k = Math.ceil(Math.abs(darkCount * 20 - total * 10) / total) - 1;
      if (k > 0) score += k * 10;

      return score;
    }

    var bestMask = 0;
    var bestScore = 1e9;
    for (var m = 0; m < 8; m++) {
      applyMask(m);
      drawFormatBits(m);
      var sc = penaltyScore();
      if (sc < bestScore) {
        bestScore = sc;
        bestMask = m;
      }
      applyMask(m); // revertir XOR
    }

    applyMask(bestMask);
    drawFormatBits(bestMask);

    return { size: size, modules: modules };
  }

  function toSvgString(text, pixelSize) {
    var px = pixelSize || 160;
    var bytes = toUtf8Bytes(text);
    var version = pickVersion(bytes.length);
    var codewords = encodeCodewords(version, bytes);
    var qr = createMatrix(version, codewords);
    var border = 2;
    var full = qr.size + border * 2;
    var path = '';

    for (var y = 0; y < qr.size; y++) {
      for (var x = 0; x < qr.size; x++) {
        if (qr.modules[y][x]) {
          path += 'M' + (x + border) + ',' + (y + border) + 'h1v1h-1z';
        }
      }
    }

    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + full + ' ' + full +
      '" width="' + px + '" height="' + px + '" shape-rendering="crispEdges">' +
      '<rect width="100%" height="100%" fill="#ffffff"/>' +
      '<path d="' + path + '" fill="#000000"/>' +
      '</svg>';
  }

  function toSvgDataUrl(text, pixelSize) {
    var svg = toSvgString(text, pixelSize);
    return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
  }

  SmartWall.QR = {
    toSvgString: toSvgString,
    toSvgDataUrl: toSvgDataUrl,
    createMatrixFromText: function(text) {
      var bytes = toUtf8Bytes(text);
      var v = pickVersion(bytes.length);
      return createMatrix(v, encodeCodewords(v, bytes));
    }
  };
})(window);
