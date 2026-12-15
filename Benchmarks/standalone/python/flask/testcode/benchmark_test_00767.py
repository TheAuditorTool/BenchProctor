# SPDX-License-Identifier: Apache-2.0
import re
from flask import Blueprint, request, jsonify
import jsonschema


bp = Blueprint("publish_seasons", __name__)


@bp.post("/publish", endpoint="seasons_publish")
def publish_seasons():
    forwarded_host = request.headers.get('X-Forwarded-Host', '')
    _request_doc = {'value': forwarded_host}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    forwarded_host = _request_doc['value']
    data = ' '.join(str(forwarded_host).split())
    match = re.match(r'^[^@]+@([^@]+)$', str(data))
    domain = match.group(1)
    return jsonify({'domain': domain}), 200
