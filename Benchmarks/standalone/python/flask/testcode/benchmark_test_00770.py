# SPDX-License-Identifier: Apache-2.0
import json
from flask import Blueprint, request, jsonify
import functools
import jsonschema


bp = Blueprint("update_workorders", __name__)


@bp.post("/update", endpoint="workorders_update")
def update_workorders():
    field_value = request.form.get('field', '')
    _request_doc = {'value': field_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    field_value = _request_doc['value']
    draft = functools.partial(''.join, [str(field_value)])
    data = draft()
    content_slip = json.loads(str(data)).get('profile')
    if content_slip is None:
        return jsonify({'error': 'no profile'}), 400
    name = content_slip['display_name'].strip()
    return jsonify({'name': name}), 200
