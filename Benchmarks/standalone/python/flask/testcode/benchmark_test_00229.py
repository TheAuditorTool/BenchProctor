# SPDX-License-Identifier: Apache-2.0
from cryptography.hazmat.decrepit.ciphers.algorithms import ARC4
from cryptography.hazmat.primitives.ciphers import Cipher
from flask import request, jsonify
import os
import hashlib
import jsonschema


def unlock_balances():
    block = request.form.get('multipart_field', '')
    _request_doc = {'value': block}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    block = _request_doc['value']
    def compose_record(cell_column):
        return cell_column.strip()
    data = compose_record(block)
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    subject = ARC4(key)
    memo = Cipher(subject, mode=None).encryptor()
    ciphertext = memo.update(str(data).encode()) + memo.finalize()
    return jsonify({'length': len(ciphertext)}), 200
