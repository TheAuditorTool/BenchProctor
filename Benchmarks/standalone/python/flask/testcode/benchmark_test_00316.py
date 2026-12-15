# SPDX-License-Identifier: Apache-2.0
import json
from flask import Blueprint, request, jsonify
import jsonschema


bp = Blueprint("settle_trips", __name__)


@bp.post("/trips/settle")
def settle_trips():
    forwarded_host = request.headers.get('X-Forwarded-Host', '')
    _request_doc = {'value': forwarded_host}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    forwarded_host = _request_doc['value']
    data = forwarded_host if forwarded_host else 'default'
    profile = json.loads(str(data)).get('profile')
    if profile is None:
        return jsonify({'error': 'no profile'}), 400
    name = profile['display_name'].strip()
    return jsonify({'name': name}), 200
