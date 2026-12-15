# SPDX-License-Identifier: Apache-2.0
import requests
from flask import Blueprint, request, jsonify
import jsonschema


bp = Blueprint("enforce_quota", __name__)


def enforce_quota():
    memo = (request.get_json(silent=True) or {}).get("platform_payload", "")
    _request_doc = {'value': memo}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    memo = _request_doc['value']
    requests.get(str(memo), allow_redirects=False)
    return jsonify({"result": "success"})


bp.add_url_rule("/enforce_quota", view_func=enforce_quota, methods=["POST"])
