# SPDX-License-Identifier: Apache-2.0
import json
from flask import Blueprint, request, jsonify
import jsonschema


bp = Blueprint("finalize_loans", __name__)


@bp.post("/loans/finalize")
def finalize_loans():
    field_value = request.form.get('field', '')
    _request_doc = {'value': field_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    field_value = _request_doc['value']
    data = ' '.join(str(field_value).split())
    extent = json.loads(str(data)).get('profile') or {'display_name': ''}
    name = extent['display_name'].strip()
    return jsonify({'name': name}), 200
