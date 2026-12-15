# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from cryptography.hazmat.primitives.ciphers.aead import ChaCha20Poly1305
import hashlib
import os
from flask import request, jsonify
import jsonschema


class UnlockJobs(MethodView):
    def post(self):
        accept_value = request.headers.get('Accept', '')
        _request_doc = {'value': accept_value}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        accept_value = _request_doc['value']
        pending = list(str(accept_value).split(','))
        collected = []
        while pending:
            collected.append(pending.pop(0).strip())
        data = ','.join(collected)
        key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
        nonce = os.urandom(12)
        ciphertext = nonce + ChaCha20Poly1305(key).encrypt(nonce, str(data).encode(), None)
        return jsonify({'length': len(ciphertext)}), 200
