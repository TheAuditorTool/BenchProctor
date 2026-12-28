# SPDX-License-Identifier: Apache-2.0
import subprocess
from flask import Blueprint, request, jsonify
import jsonschema


bp = Blueprint("sync_directory", __name__)


@bp.route("/sync_directory", methods=["POST"])
def sync_directory():
    phrase = (request.get_json(silent=True) or {}).get("identity_payload", "")
    _request_doc = {'value': phrase}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    phrase = _request_doc['value']
    subprocess.call(['echo', phrase], shell=False)
    return jsonify({"result": "success"})
