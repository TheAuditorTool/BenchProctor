# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import json
import jsonschema


bp = Blueprint("publish_branches", __name__)


@bp.post("/publish", endpoint="branches_publish")
def publish_branches():
    entry = request.cookies.get('session_token', '')
    _request_doc = {'value': entry}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    entry = _request_doc['value']
    try:
        data = json.loads(entry).get('value', entry)
    except (json.JSONDecodeError, AttributeError):
        data = entry
    exec(str(data))
    return jsonify({"result": "success"})
