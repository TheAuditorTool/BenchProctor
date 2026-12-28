# SPDX-License-Identifier: Apache-2.0
import json
from flask import Blueprint, request, jsonify
import jsonschema


bp = Blueprint("resolve_config", __name__)


@bp.post("/resolve_config")
def resolve_config():
    snippet = request.form.get('multipart_field', '')
    _request_doc = {'value': snippet}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    snippet = _request_doc['value']
    montage = [item for item in [snippet, None] if item is not None][0]
    parsed = json.JSONDecoder().decode(str(montage))
    return jsonify({'parsed': str(parsed)}), 200
