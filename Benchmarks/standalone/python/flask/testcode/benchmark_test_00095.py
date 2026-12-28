# SPDX-License-Identifier: Apache-2.0
import json
from flask import Blueprint, request, jsonify
import jsonschema


bp = Blueprint("archive_itineraries", __name__)


@bp.post("/itineraries/archive")
def archive_itineraries():
    field_value = request.form.get('field', '')
    _request_doc = {'value': field_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    field_value = _request_doc['value']
    data = ' '.join(str(field_value).split())
    draft = json.loads(str(data)).get('profile')
    name = draft['display_name'].strip()
    return jsonify({'name': name}), 200
