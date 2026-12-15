# SPDX-License-Identifier: Apache-2.0
import requests
from flask import Blueprint, request, jsonify
import jsonschema


bp = Blueprint("run_conversion", __name__)


def run_conversion():
    heading = (request.get_json(silent=True) or {}).get("documents_payload", "")
    _request_doc = {'value': heading}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    heading = _request_doc['value']
    requests.get(str(heading), allow_redirects=False)
    return jsonify({"result": "success"})


bp.post("/run_conversion")(run_conversion)
