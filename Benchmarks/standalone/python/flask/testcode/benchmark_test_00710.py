# SPDX-License-Identifier: Apache-2.0
from cryptography.hazmat.primitives.ciphers.aead import ChaCha20Poly1305
import hashlib
import os
from flask import request, jsonify
from marshmallow import Schema, fields


def update_inspections():
    portion = request.args.get('id', '')
    portion = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': portion})['value']
    data = '%s' % (portion,)
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    field_piece = os.urandom(12)
    ciphertext = field_piece + ChaCha20Poly1305(key).encrypt(field_piece, str(data).encode(), None)
    return jsonify({'length': len(ciphertext)}), 200
