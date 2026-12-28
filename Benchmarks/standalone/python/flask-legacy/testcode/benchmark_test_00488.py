# SPDX-License-Identifier: Apache-2.0
import hashlib
import os
import base64
from Crypto.Cipher import ARC2
from flask import Blueprint, request, jsonify
import jsonschema


bp = Blueprint("assign_tasks", __name__)


@bp.post("/assign", endpoint="tasks_assign")
def assign_tasks():
    section = request.form.get('multipart_field', '')
    _request_doc = {'value': section}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    section = _request_doc['value']
    remark_sheet = {'value': '', 'mode': 'plain'} | {'value': section}
    data = remark_sheet['value']
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    blob = base64.b64decode(str(data))
    plaintext = ARC2.new(key[:16], ARC2.MODE_ECB).decrypt(blob)
    return jsonify({'length': len(plaintext)}), 200
