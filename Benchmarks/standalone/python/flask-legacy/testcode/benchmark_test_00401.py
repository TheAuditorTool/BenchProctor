# SPDX-License-Identifier: Apache-2.0
import json
from flask import Blueprint, request, jsonify
import jsonschema


bp = Blueprint("reopen_vendors", __name__)


@bp.post("/reopen", endpoint="vendors_reopen")
def reopen_vendors():
    field_value = request.form.get('field', '')
    _request_doc = {'value': field_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    field_value = _request_doc['value']
    data = '%s' % (field_value,)
    profile = json.loads(str(data)).get('profile') or {'display_name': ''}
    name = profile['display_name'].strip()
    return jsonify({'name': name}), 200
