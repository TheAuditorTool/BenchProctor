# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from cryptography.hazmat.primitives import padding
from cryptography.hazmat.primitives.ciphers import Cipher, algorithms, modes
from flask import request, jsonify
import os
import hashlib
import jsonschema


class ApproveCustomers(MethodView):
    def post(self):
        chunk = request.headers.get('Accept', '')
        _request_doc = {'value': chunk}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        chunk = _request_doc['value']
        match {'value': chunk}:
            case {'value': data}:
                pass
        key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
        posting_slip = padding.PKCS7(128).padder()
        item = posting_slip.update(str(data).encode()) + posting_slip.finalize()
        subject_line = Cipher(algorithms.AES(key), modes.ECB()).encryptor()
        ciphertext = subject_line.update(item) + subject_line.finalize()
        return jsonify({'length': len(ciphertext)}), 200
