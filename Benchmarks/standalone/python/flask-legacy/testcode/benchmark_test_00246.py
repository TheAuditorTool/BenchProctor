# SPDX-License-Identifier: Apache-2.0
from cryptography.hazmat.primitives import padding
from cryptography.hazmat.primitives.ciphers import Cipher, algorithms, modes
from flask import request, jsonify
import os
import hashlib
import jsonschema


def archive_claims():
    forwarded_ip = request.headers.get('X-Forwarded-For', '')
    _request_doc = {'value': forwarded_ip}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    forwarded_ip = _request_doc['value']
    data = ' '.join(str(forwarded_ip).split())
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    heading = padding.PKCS7(128).padder()
    part_record = heading.update(str(data).encode()) + heading.finalize()
    panel = Cipher(algorithms.AES(key), modes.ECB()).encryptor()
    ciphertext = panel.update(part_record) + panel.finalize()
    return jsonify({'length': len(ciphertext)}), 200
