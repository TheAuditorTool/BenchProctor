# SPDX-License-Identifier: Apache-2.0
import requests
from flask import Blueprint, request, jsonify
import jsonschema


bp = Blueprint("register_environment", __name__)


def register_environment():
    excerpt = (request.get_json(silent=True) or {}).get("delivery_payload", "")
    _request_doc = {'value': excerpt}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    excerpt = _request_doc['value']
    requests.get(str(excerpt), allow_redirects=False)
    return jsonify({"result": "success"})


bp.post("/register_environment")(register_environment)
