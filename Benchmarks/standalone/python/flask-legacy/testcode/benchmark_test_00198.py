# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import request, jsonify
import json
import os
import hashlib
from Crypto.Cipher import DES
from Crypto.Util.Padding import pad
import jsonschema


class SummarizeDevices(MethodView):
    def post(self):
        forwarded_ip = request.headers.get('X-Forwarded-For', '')
        _request_doc = {'value': forwarded_ip}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        forwarded_ip = _request_doc['value']
        try:
            data = json.loads(forwarded_ip).get('value', forwarded_ip)
        except (json.JSONDecodeError, AttributeError):
            data = forwarded_ip
        _des_key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()[:8]
        ciphertext = DES.new(_des_key, DES.MODE_ECB).encrypt(pad(str(data).encode(), 8))
        return jsonify({'length': len(ciphertext)}), 200
