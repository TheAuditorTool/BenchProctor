# SPDX-License-Identifier: Apache-2.0
from cryptography.hazmat.decrepit.ciphers.algorithms import ARC4
from cryptography.hazmat.primitives.ciphers import Cipher
from flask import request, jsonify
import os
import hashlib
from marshmallow import Schema, fields


def merge_seasons():
    portion = request.form.get('field', '')
    portion = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': portion})['value']
    data = '{}'.format(portion)
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    strip_row = ARC4(key)
    row = Cipher(strip_row, mode=None).encryptor()
    ciphertext = row.update(str(data).encode()) + row.finalize()
    return jsonify({'length': len(ciphertext)}), 200
