// SMART WALL · CRYPTO & SECURE ROOM SYNC (v27)
// Compatible con Safari iOS 12.5.7 (HTTP local y HTTPS GitHub Pages, sin depender de crypto.subtle)

(function(global) {
  'use strict';

  var SmartWall = global.SmartWall = global.SmartWall || {};

  var K = [
    0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
    0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
    0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
    0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
    0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
    0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
    0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
    0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2
  ];

  function rotr(x, n) {
    return (x >>> n) | (x << (32 - n));
  }

  function utf8ToBytes(str) {
    var s = String(str || '');
    if (typeof TextEncoder !== 'undefined') {
      return new TextEncoder().encode(s);
    }
    var encoded = unescape(encodeURIComponent(s));
    var out = new Uint8Array(encoded.length);
    for (var i = 0; i < encoded.length; i++) {
      out[i] = encoded.charCodeAt(i);
    }
    return out;
  }

  function bytesToUtf8(bytes) {
    if (typeof TextDecoder !== 'undefined') {
      return new TextDecoder('utf-8').decode(bytes);
    }
    var bin = '';
    for (var i = 0; i < bytes.length; i++) {
      bin += String.fromCharCode(bytes[i]);
    }
    return decodeURIComponent(escape(bin));
  }

  function bytesToHex(bytes) {
    var hex = '';
    for (var i = 0; i < bytes.length; i++) {
      var b = bytes[i].toString(16);
      hex += b.length < 2 ? '0' + b : b;
    }
    return hex;
  }

  function bytesToBase64(bytes) {
    var bin = '';
    for (var i = 0; i < bytes.length; i++) {
      bin += String.fromCharCode(bytes[i]);
    }
    return btoa(bin);
  }

  function base64ToBytes(b64) {
    var bin = atob(String(b64 || ''));
    var out = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) {
      out[i] = bin.charCodeAt(i);
    }
    return out;
  }

  function concatBytes(arrays) {
    var total = 0;
    for (var i = 0; i < arrays.length; i++) {
      total += arrays[i].length;
    }
    var res = new Uint8Array(total);
    var offset = 0;
    for (var j = 0; j < arrays.length; j++) {
      res.set(arrays[j], offset);
      offset += arrays[j].length;
    }
    return res;
  }

  function randomBytes(len) {
    var out = new Uint8Array(len);
    var cryptoObj = global.crypto || global.msCrypto;
    if (cryptoObj && typeof cryptoObj.getRandomValues === 'function') {
      cryptoObj.getRandomValues(out);
      return out;
    }
    for (var i = 0; i < len; i++) {
      out[i] = Math.floor(Math.random() * 256) ^ ((Date.now() >>> (i % 8)) & 0xff);
    }
    return out;
  }

  function generateRoomCode(length) {
    var chars = 'abcdefghjkmnpqrstuvwxyz23456789';
    var targetLen = length || 10;
    var limit = 31 * 8; // 248 para muestreo uniforme sin sesgo de módulo
    var code = '';
    while (code.length < targetLen) {
      var rnd = randomBytes(targetLen * 2);
      for (var i = 0; i < rnd.length && code.length < targetLen; i++) {
        if (rnd[i] < limit) {
          code += chars.charAt(rnd[i] % 31);
        }
      }
    }
    return code;
  }

  function sanitizeRoomCode(raw) {
    return String(raw || '').toLowerCase().replace(/[^a-z0-9]/g, '').substring(0, 24);
  }

  function formatRoomCodeDisplay(code) {
    var clean = sanitizeRoomCode(code).toUpperCase();
    if (clean.length === 10) {
      return clean.substring(0, 5) + '-' + clean.substring(5);
    }
    return clean;
  }

  function sha256Bytes(msgBytes) {
    var len = msgBytes.length;
    var bitLenHi = Math.floor((len * 8) / 0x100000000);
    var bitLenLo = (len * 8) >>> 0;

    var paddedLen = ((len + 9 + 63) >> 6) << 6;
    var buf = new Uint8Array(paddedLen);
    buf.set(msgBytes);
    buf[len] = 0x80;

    buf[paddedLen - 8] = (bitLenHi >>> 24) & 0xff;
    buf[paddedLen - 7] = (bitLenHi >>> 16) & 0xff;
    buf[paddedLen - 6] = (bitLenHi >>> 8) & 0xff;
    buf[paddedLen - 5] = bitLenHi & 0xff;
    buf[paddedLen - 4] = (bitLenLo >>> 24) & 0xff;
    buf[paddedLen - 3] = (bitLenLo >>> 16) & 0xff;
    buf[paddedLen - 2] = (bitLenLo >>> 8) & 0xff;
    buf[paddedLen - 1] = bitLenLo & 0xff;

    var h0 = 0x6a09e667;
    var h1 = 0xbb67ae85;
    var h2 = 0x3c6ef372;
    var h3 = 0xa54ff53a;
    var h4 = 0x510e527f;
    var h5 = 0x9b05688c;
    var h6 = 0x1f83d9ab;
    var h7 = 0x5be0cd19;

    var w = new Int32Array(64);

    for (var off = 0; off < paddedLen; off += 64) {
      for (var i = 0; i < 16; i++) {
        var j = off + i * 4;
        w[i] = ((buf[j] << 24) | (buf[j + 1] << 16) | (buf[j + 2] << 8) | buf[j + 3]) | 0;
      }
      for (var t = 16; t < 64; t++) {
        var v15 = w[t - 15];
        var v2 = w[t - 2];
        var s0 = rotr(v15, 7) ^ rotr(v15, 18) ^ (v15 >>> 3);
        var s1 = rotr(v2, 17) ^ rotr(v2, 19) ^ (v2 >>> 10);
        w[t] = (w[t - 16] + s0 + w[t - 7] + s1) | 0;
      }

      var a = h0, b = h1, c = h2, d = h3, e = h4, f = h5, g = h6, h = h7;

      for (var r = 0; r < 64; r++) {
        var S1 = rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25);
        var ch = (e & f) ^ ((~e) & g);
        var temp1 = (h + S1 + ch + K[r] + w[r]) | 0;
        var S0 = rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22);
        var maj = (a & b) ^ (a & c) ^ (b & c);
        var temp2 = (S0 + maj) | 0;

        h = g;
        g = f;
        f = e;
        e = (d + temp1) | 0;
        d = c;
        c = b;
        b = a;
        a = (temp1 + temp2) | 0;
      }

      h0 = (h0 + a) | 0;
      h1 = (h1 + b) | 0;
      h2 = (h2 + c) | 0;
      h3 = (h3 + d) | 0;
      h4 = (h4 + e) | 0;
      h5 = (h5 + f) | 0;
      h6 = (h6 + g) | 0;
      h7 = (h7 + h) | 0;
    }

    var out = new Uint8Array(32);
    var hs = [h0, h1, h2, h3, h4, h5, h6, h7];
    for (var k = 0; k < 8; k++) {
      out[k * 4] = (hs[k] >>> 24) & 0xff;
      out[k * 4 + 1] = (hs[k] >>> 16) & 0xff;
      out[k * 4 + 2] = (hs[k] >>> 8) & 0xff;
      out[k * 4 + 3] = hs[k] & 0xff;
    }
    return out;
  }

  function sha256Hex(str) {
    return bytesToHex(sha256Bytes(utf8ToBytes(str)));
  }

  function hmacSha256(keyBytes, dataBytes) {
    var k = keyBytes;
    if (k.length > 64) {
      k = sha256Bytes(k);
    }
    var ipad = new Uint8Array(64);
    var opad = new Uint8Array(64);
    for (var i = 0; i < 64; i++) {
      var kb = i < k.length ? k[i] : 0;
      ipad[i] = kb ^ 0x36;
      opad[i] = kb ^ 0x5c;
    }
    var inner = sha256Bytes(concatBytes([ipad, dataBytes]));
    return sha256Bytes(concatBytes([opad, inner]));
  }

  function deriveKeys(roomCode) {
    var clean = sanitizeRoomCode(roomCode);
    return {
      encKey: sha256Bytes(utf8ToBytes('smartwall-enc-v2:' + clean)),
      macKey: sha256Bytes(utf8ToBytes('smartwall-mac-v2:' + clean))
    };
  }

  function deriveTopicName(roomCode) {
    var clean = sanitizeRoomCode(roomCode);
    return 'sw-' + sha256Hex('smartwall-topic-v2:' + clean).substring(0, 26);
  }

  function xorKeystream(encKey, iv, inputBytes) {
    var out = new Uint8Array(inputBytes.length);
    var blockInput = new Uint8Array(32 + 16 + 4);
    blockInput.set(encKey, 0);
    blockInput.set(iv, 32);

    var counter = 0;
    for (var pos = 0; pos < inputBytes.length; pos += 32) {
      blockInput[48] = (counter >>> 24) & 0xff;
      blockInput[49] = (counter >>> 16) & 0xff;
      blockInput[50] = (counter >>> 8) & 0xff;
      blockInput[51] = counter & 0xff;
      counter++;

      var ks = sha256Bytes(blockInput);
      var end = Math.min(32, inputBytes.length - pos);
      for (var i = 0; i < end; i++) {
        out[pos + i] = inputBytes[pos + i] ^ ks[i];
      }
    }
    return out;
  }

  var V2_AAD = utf8ToBytes('sw-aead-v2:');

  function encryptPayload(roomCode, payloadObj) {
    var keys = deriveKeys(roomCode);
    var iv = randomBytes(16);
    var ptBytes = utf8ToBytes(JSON.stringify(payloadObj));
    var ctBytes = xorKeystream(keys.encKey, iv, ptBytes);
    var mac = hmacSha256(keys.macKey, concatBytes([V2_AAD, iv, ctBytes]));

    return JSON.stringify({
      v: 2,
      iv: bytesToBase64(iv),
      ct: bytesToBase64(ctBytes),
      mac: bytesToBase64(mac)
    });
  }

  function decryptPayload(roomCode, rawMessage) {
    try {
      var env = typeof rawMessage === 'string' ? JSON.parse(rawMessage) : rawMessage;
      if (!env || env.v !== 2 || !env.iv || !env.ct || !env.mac) return null;

      var iv = base64ToBytes(env.iv);
      var ct = base64ToBytes(env.ct);
      var mac = base64ToBytes(env.mac);
      if (iv.length !== 16 || mac.length !== 32) return null;

      var keys = deriveKeys(roomCode);
      var expected = hmacSha256(keys.macKey, concatBytes([V2_AAD, iv, ct]));
      var diff = 0;
      for (var i = 0; i < 32; i++) {
        diff |= mac[i] ^ expected[i];
      }
      if (diff !== 0) return null;

      var ptBytes = xorKeystream(keys.encKey, iv, ct);
      var parsed = JSON.parse(bytesToUtf8(ptBytes));

      // Ventana anti-replay de 10 minutos para evitar comandos viejos cacheados en SSE
      if (parsed && typeof parsed.ts === 'number') {
        if (Math.abs(Date.now() - parsed.ts) > 10 * 60 * 1000) {
          return null;
        }
      }
      return parsed;
    } catch (e) {
      return null;
    }
  }

  SmartWall.Crypto = {
    randomBytes: randomBytes,
    generateRoomCode: generateRoomCode,
    sanitizeRoomCode: sanitizeRoomCode,
    formatRoomCodeDisplay: formatRoomCodeDisplay,
    sha256Hex: sha256Hex,
    hmacSha256: hmacSha256,
    deriveTopicName: deriveTopicName,
    encryptPayload: encryptPayload,
    decryptPayload: decryptPayload
  };
})(window);
