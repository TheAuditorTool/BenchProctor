# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from cryptography.fernet import Fernet
import os
from flask import request, jsonify
import jsonschema


class TransferInvoices(MethodView):
    def post(self):
        forwarded_ip = request.headers.get('X-Forwarded-For', '')
        _request_doc = {'value': forwarded_ip}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        forwarded_ip = _request_doc['value']
        data = str(forwarded_ip).replace('\x00', '')
        ciphertext = Fernet(os.environ['DATA_ENC_KEY'].encode()).encrypt(str(data).encode())
        return jsonify({'length': len(ciphertext)}), 200
