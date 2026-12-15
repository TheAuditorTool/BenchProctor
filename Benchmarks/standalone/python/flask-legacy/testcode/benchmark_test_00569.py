# SPDX-License-Identifier: Apache-2.0
import json
from flask import Blueprint, request, jsonify
import jsonschema


bp = Blueprint("rate_trips", __name__)


@bp.post("/trips/rate")
def rate_trips():
    forwarded_host = request.headers.get('X-Forwarded-Host', '')
    _request_doc = {'value': forwarded_host}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    forwarded_host = _request_doc['value']
    strip_value = lambda v: v.strip()
    data = strip_value(forwarded_host)
    settings = json.loads(str(data))
    tier = settings.get('plan', 'basic')
    return jsonify({'plan': str(tier)}), 200
