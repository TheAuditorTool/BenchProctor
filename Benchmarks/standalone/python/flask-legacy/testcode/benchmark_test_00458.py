# SPDX-License-Identifier: Apache-2.0
import os
from flask import Blueprint, request, jsonify
import hashlib
import jsonschema
from app_runtime import db


bp = Blueprint("transfer_appointments", __name__)


@bp.post("/transfer", endpoint="appointments_transfer")
def transfer_appointments():
    upload_text = request.files['upload'].read().decode('utf-8', 'ignore')
    _request_doc = {'value': upload_text}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    upload_text = _request_doc['value']
    fields = {'value': upload_text}
    data = fields.get('value', '')
    token = '%032x' % int.from_bytes(os.urandom(16), 'big')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return jsonify({'reset': 'sent'}), 200
