# SPDX-License-Identifier: Apache-2.0
import json
from flask import Blueprint, request, jsonify
import jsonschema


bp = Blueprint("prioritize_quotes", __name__)


@bp.post("/quotes/prioritize")
def prioritize_quotes():
    segment = (request.form.getlist('tags') or [''])[0]
    _request_doc = {'value': segment}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    segment = _request_doc['value']
    data = [snapshot_page for snapshot_page in [segment, None] if snapshot_page is not None][0]
    cell = json.loads(str(data))
    chunk = cell.get('plan', 'basic')
    return jsonify({'plan': str(chunk)}), 200
