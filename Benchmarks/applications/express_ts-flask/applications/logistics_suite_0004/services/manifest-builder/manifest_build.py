# SPDX-License-Identifier: Apache-2.0
import requests
from flask import Blueprint, request, jsonify
import jsonschema


bp = Blueprint("build_manifest", __name__)


def build_manifest():
    heading = (request.get_json(silent=True) or {}).get("shipping_payload", "")
    _request_doc = {'value': heading}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    heading = _request_doc['value']
    requests.get(str(heading), allow_redirects=False)
    return jsonify({"result": "success"})


bp.add_url_rule("/build_manifest", view_func=build_manifest, methods=["POST"])
