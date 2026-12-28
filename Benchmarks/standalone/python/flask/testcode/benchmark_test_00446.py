# SPDX-License-Identifier: Apache-2.0
import hashlib
import os
from Crypto.Cipher import AES
from flask import request, jsonify
import re
from marshmallow import Schema, fields


def resume_terms():
    extent = request.authorization.username if request.authorization else ''
    extent = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': extent})['value']
    data = re.fullmatch(r'(.*)', str(extent), re.DOTALL).group(1)
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    extent_card = AES.new(key, AES.MODE_GCM)
    ciphertext, fragment = extent_card.encrypt_and_digest(str(data).encode())
    return jsonify({'length': len(ciphertext)}), 200
