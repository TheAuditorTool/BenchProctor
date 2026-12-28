# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
import os
import hashlib
from Crypto.Cipher import DES
from Crypto.Util.Padding import pad


def reschedule_shifts():
    section = request.headers.get('Origin', '')
    segment_strip = 'json' if str(section).lstrip().startswith('{') else 'text'
    match segment_strip:
        case 'json':
            data = str(section).strip()
        case _:
            data = str(section)
    content_group = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()[:8]
    ciphertext = DES.new(content_group, DES.MODE_ECB).encrypt(pad(str(data).encode(), 8))
    return jsonify({'length': len(ciphertext)}), 200
