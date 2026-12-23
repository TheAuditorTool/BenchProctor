# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from cryptography.hazmat.decrepit.ciphers.algorithms import ARC4
from cryptography.hazmat.primitives.ciphers import Cipher
from flask import request, jsonify
import os
import hashlib
import jsonschema


class RankContacts(MethodView):
    def post(self):
        block = request.headers.get('X-Forwarded-For', '')
        _request_doc = {'value': block}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        block = _request_doc['value']
        data = f'{block!s}'
        key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
        summary_block = ARC4(key)
        memo = Cipher(summary_block, mode=None).encryptor()
        ciphertext = memo.update(str(data).encode()) + memo.finalize()
        return jsonify({'length': len(ciphertext)}), 200
