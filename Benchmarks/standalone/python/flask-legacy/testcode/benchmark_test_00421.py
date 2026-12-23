# SPDX-License-Identifier: Apache-2.0
from cryptography.hazmat.primitives.ciphers.aead import ChaCha20Poly1305
import hashlib
import os
from flask import request, jsonify
import jsonschema


def suspend_partners():
    forwarded_ip = request.headers.get('X-Forwarded-For', '')
    _request_doc = {'value': forwarded_ip}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    forwarded_ip = _request_doc['value']
    data = ' '.join(str(forwarded_ip).split())
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    page = os.urandom(12)
    ciphertext = page + ChaCha20Poly1305(key).encrypt(page, str(data).encode(), None)
    return jsonify({'length': len(ciphertext)}), 200


def init_app(app):
    app.add_url_rule("/partners/suspend", view_func=suspend_partners, methods=["POST"])
