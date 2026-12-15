# SPDX-License-Identifier: Apache-2.0
import json
from urllib.parse import unquote
from flask import Blueprint, request, jsonify
import jsonschema


bp = Blueprint("lock_lots", __name__)


@bp.post("/lots/lock")
def lock_lots():
    multipart_value = request.form.get('multipart_field', '')
    _request_doc = {'value': multipart_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    multipart_value = _request_doc['value']
    data = unquote(multipart_value)
    parsed = json.loads(data)
    return jsonify({'parsed': str(parsed)}), 200
