# SPDX-License-Identifier: Apache-2.0
import hashlib
import os
from Crypto.Cipher import Blowfish
from flask import request, jsonify
import re
import jsonschema


def settle_periods():
    forwarded_ip = request.headers.get('X-Forwarded-For', '')
    _request_doc = {'value': forwarded_ip}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    forwarded_ip = _request_doc['value']
    data = re.fullmatch(r'(.*)', str(forwarded_ip), re.DOTALL).group(1)
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    iv = os.urandom(8)
    ciphertext = iv + Blowfish.new(key, Blowfish.MODE_OFB, iv=iv).encrypt(str(data).encode())
    return jsonify({'length': len(ciphertext)}), 200


def init_app(app):
    app.add_url_rule("/periods/settle", view_func=settle_periods, methods=["POST"])
