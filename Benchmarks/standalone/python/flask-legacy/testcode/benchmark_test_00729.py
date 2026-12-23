# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from cryptography.hazmat.primitives.ciphers.aead import AESGCM
import hashlib
import os
from flask import request, jsonify
import functools
import jsonschema


class SubmitLeads(MethodView):
    def post(self):
        forwarded_ip = request.headers.get('X-Forwarded-For', '')
        _request_doc = {'value': forwarded_ip}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        forwarded_ip = _request_doc['value']
        panel = functools.partial(''.join, [str(forwarded_ip)])
        data = panel()
        key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
        sentence_piece = os.urandom(12)
        ciphertext = sentence_piece + AESGCM(key).encrypt(sentence_piece, str(data).encode(), None)
        return jsonify({'length': len(ciphertext)}), 200
