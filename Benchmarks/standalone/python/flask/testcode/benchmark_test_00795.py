# SPDX-License-Identifier: Apache-2.0
import hashlib
import os
import base64
from Crypto.Cipher import ARC2
from flask import Blueprint, request, jsonify
import jsonschema


bp = Blueprint("restore_addresses", __name__)


@bp.post("/addresses/restore")
def restore_addresses():
    accept_value = request.headers.get('Accept', '')
    _request_doc = {'value': accept_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    accept_value = _request_doc['value']
    match {'value': accept_value}:
        case {'value': data}:
            pass
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    blob = base64.b64decode(str(data))
    plaintext = ARC2.new(key[:16], ARC2.MODE_ECB).decrypt(blob)
    return jsonify({'length': len(plaintext)}), 200
