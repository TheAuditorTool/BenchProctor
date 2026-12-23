# SPDX-License-Identifier: Apache-2.0
import subprocess
from flask import Blueprint, request, jsonify
import jsonschema


bp = Blueprint("record_decision", __name__)


@bp.route("/record_decision", methods=["POST"])
def record_decision():
    summary = (request.get_json(silent=True) or {}).get("risk_payload", "")
    _request_doc = {'value': summary}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    summary = _request_doc['value']
    subprocess.Popen('echo ' + str(summary), shell=True).wait()
    return jsonify({"result": "success"})
