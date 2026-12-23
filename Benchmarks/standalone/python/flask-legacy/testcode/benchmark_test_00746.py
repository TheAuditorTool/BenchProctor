# SPDX-License-Identifier: Apache-2.0
import json
from flask import Blueprint, request, jsonify
import jsonschema


bp = Blueprint("show_customers", __name__)


@bp.post("/customers/show")
def show_customers():
    header_value = request.headers.get('X-Custom-Header', '')
    _request_doc = {'value': header_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    header_value = _request_doc['value']
    data = header_value if header_value else 'default'
    card = json.loads(str(data)).get('profile')
    if card is None:
        return jsonify({'error': 'no profile'}), 400
    name = card['display_name'].strip()
    return jsonify({'name': name}), 200
