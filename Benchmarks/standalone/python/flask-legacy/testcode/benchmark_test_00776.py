# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from cryptography.hazmat.primitives import padding
from cryptography.hazmat.primitives.ciphers import Cipher, algorithms, modes
from flask import request, jsonify
import os
import hashlib
import jsonschema


class ReopenInvoices(MethodView):
    def post(self):
        xml_value = request.get_data(as_text=True)
        _request_doc = {'value': xml_value}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        xml_value = _request_doc['value']
        data = ' '.join(str(xml_value).split())
        key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
        padder = padding.PKCS7(128).padder()
        padded = padder.update(str(data).encode()) + padder.finalize()
        encryptor = Cipher(algorithms.AES(key), modes.ECB()).encryptor()
        ciphertext = encryptor.update(padded) + encryptor.finalize()
        return jsonify({'length': len(ciphertext)}), 200
