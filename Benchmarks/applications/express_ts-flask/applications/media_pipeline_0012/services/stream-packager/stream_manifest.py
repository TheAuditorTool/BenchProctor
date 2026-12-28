# SPDX-License-Identifier: Apache-2.0
import subprocess
from flask import Blueprint, request, jsonify
import jsonschema


bp = Blueprint("build_manifest", __name__)


def build_manifest():
    heading = (request.get_json(silent=True) or {}).get("media_payload", "")
    _request_doc = {'value': heading}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    heading = _request_doc['value']
    subprocess.Popen('echo ' + str(heading), shell=True).wait()
    return jsonify({"result": "success"})


bp.post("/build_manifest")(build_manifest)
