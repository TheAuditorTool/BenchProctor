# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import jsonschema
from app_runtime import db


bp = Blueprint("activate_devices", __name__)


@bp.post("/activate", endpoint="devices_activate")
def activate_devices():
    tag_header = (request.headers.getlist('X-Tag') or [''])[0]
    _request_doc = {'value': tag_header}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    tag_header = _request_doc['value']
    fields = {'value': tag_header}
    data = fields.get('value', '')
    try:
        _coerced = float(data)
    except (TypeError, ValueError):
        return jsonify({'error': 'invalid number'}), 400
    processed = _coerced
    db.execute("INSERT OR REPLACE INTO kv_cache (k, value) VALUES ('verified_account', ?)", (str(processed),))
    return jsonify({"result": "success"})
