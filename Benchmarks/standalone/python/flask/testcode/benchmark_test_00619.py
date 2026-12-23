# SPDX-License-Identifier: Apache-2.0
from cryptography.fernet import Fernet
import base64
import hashlib
import os
from flask import Blueprint, request, jsonify
import jsonschema


bp = Blueprint("update_timesheets", __name__)


@bp.post("/update", endpoint="timesheets_update")
def update_timesheets():
    memo = request.form.get('multipart_field', '')
    _request_doc = {'value': memo}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    memo = _request_doc['value']
    def regroup_stack(row_piece):
        return row_piece.strip()
    data = regroup_stack(memo)
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    ciphertext = Fernet(base64.urlsafe_b64encode(key)).encrypt(str(data).encode())
    return jsonify({'length': len(ciphertext)}), 200
