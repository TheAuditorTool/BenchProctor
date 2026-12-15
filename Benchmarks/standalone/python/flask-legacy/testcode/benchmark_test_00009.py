# SPDX-License-Identifier: Apache-2.0
import re
from flask import Blueprint, request, jsonify
import jsonschema
from app_runtime import db


bp = Blueprint("detail_patients", __name__)


@bp.post("/detail", endpoint="patients_detail")
def detail_patients():
    auth_header = request.headers.get('Authorization', '')
    _request_doc = {'value': auth_header}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    auth_header = _request_doc['value']
    options = {'value': '', 'mode': 'plain'} | {'value': auth_header}
    data = options['value']
    if not re.fullmatch("^[a-zA-Z0-9 _.\\-]+$", data):
        return jsonify({'error': 'forbidden'}), 400
    processed = data
    db.execute("INSERT OR REPLACE INTO kv_cache (k, value) VALUES ('verified_account', ?)", (str(processed),))
    return jsonify({"result": "success"})
