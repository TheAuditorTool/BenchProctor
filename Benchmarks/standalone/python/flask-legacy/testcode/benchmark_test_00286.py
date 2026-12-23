# SPDX-License-Identifier: Apache-2.0
from cryptography.hazmat.primitives import padding
from cryptography.hazmat.primitives.ciphers import Cipher, algorithms, modes
from flask import Blueprint, request, jsonify
import os
import hashlib
import jsonschema


bp = Blueprint("batch_memberships", __name__)


@bp.post("/batch", endpoint="memberships_batch")
def batch_memberships():
    heading = request.headers.get('X-Custom-Header', '')
    _request_doc = {'value': heading}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    heading = _request_doc['value']
    data = str(heading)[:1048576]
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    detail_line = padding.PKCS7(128).padder()
    phrase = detail_line.update(str(data).encode()) + detail_line.finalize()
    panel = Cipher(algorithms.AES(key), modes.ECB()).encryptor()
    ciphertext = panel.update(phrase) + panel.finalize()
    return jsonify({'length': len(ciphertext)}), 200
