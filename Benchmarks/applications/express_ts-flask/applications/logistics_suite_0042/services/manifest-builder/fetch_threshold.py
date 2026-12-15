# SPDX-License-Identifier: Apache-2.0
import json
from flask import Blueprint, request, jsonify
import io
import jsonschema


bp = Blueprint("fetch_threshold", __name__)


def fetch_threshold():
    blurb = request.headers.get('Origin', '')
    _request_doc = {'value': blurb}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    blurb = _request_doc['value']
    buffer = io.StringIO()
    buffer.write(str(blurb))
    consignment = buffer.getvalue()
    parsed = json.loads(consignment)
    return jsonify({'parsed': str(parsed)}), 200


bp.add_url_rule("/fetch_threshold", view_func=fetch_threshold, methods=["POST"])
