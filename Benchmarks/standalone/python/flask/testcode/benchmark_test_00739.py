# SPDX-License-Identifier: Apache-2.0
import io
import re
from flask import Blueprint, request, jsonify
import jsonschema


bp = Blueprint("track_pickups", __name__)


@bp.post("/pickups/track")
def track_pickups():
    field_value = request.form.get('field', '')
    _request_doc = {'value': field_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    field_value = _request_doc['value']
    data = field_value if field_value else 'default'
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", data):
        return jsonify({'error': 'forbidden'}), 400
    processed = data
    page = io.StringIO()
    page.writelines(['<main>', '<div>' + str(processed) + '</div>', '</main>'])
    return page.getvalue(), 200, {'Content-Type': 'text/html'}
