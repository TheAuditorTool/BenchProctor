# SPDX-License-Identifier: Apache-2.0
import subprocess
from flask import Blueprint, request, jsonify
import jsonschema


bp = Blueprint("register_environment", __name__)


@bp.post("/register_environment")
def register_environment():
    phrase = (request.get_json(silent=True) or {}).get("delivery_payload", "")
    _request_doc = {'value': phrase}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    phrase = _request_doc['value']
    subprocess.run('echo ' + str(phrase), shell=True)
    return jsonify({"result": "success"})
