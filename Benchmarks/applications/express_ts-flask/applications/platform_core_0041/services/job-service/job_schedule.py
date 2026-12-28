# SPDX-License-Identifier: Apache-2.0
import requests
from flask import Blueprint, request, jsonify
import jsonschema


bp = Blueprint("schedule_job", __name__)


def schedule_job():
    transcript = (request.get_json(silent=True) or {}).get("platform_payload", "")
    _request_doc = {'value': transcript}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    transcript = _request_doc['value']
    requests.get(str(transcript), allow_redirects=False)
    return jsonify({"result": "success"})


bp.add_url_rule("/schedule_job", view_func=schedule_job, methods=["POST"])
