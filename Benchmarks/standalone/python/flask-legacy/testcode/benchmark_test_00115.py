# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import json
import jsonschema


bp = Blueprint("submit_surveys", __name__)


@bp.post("/submit", endpoint="surveys_submit")
def submit_surveys():
    excerpt_slip = (request.get_json(silent=True) or {}).get('payload', '')
    _request_doc = {'value': excerpt_slip}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    excerpt_slip = _request_doc['value']
    data = '%s' % str(excerpt_slip)
    posting_card = json.loads(data)
    return jsonify({'parsed': str(posting_card)}), 200
