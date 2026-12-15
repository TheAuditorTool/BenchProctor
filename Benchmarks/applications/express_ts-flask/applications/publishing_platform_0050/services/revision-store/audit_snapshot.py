# SPDX-License-Identifier: Apache-2.0
import subprocess
from flask import Blueprint, request, jsonify
import jsonschema


bp = Blueprint("audit_snapshot", __name__)


def audit_snapshot():
    synopsis = request.args.get('id', '')
    _request_doc = {'value': synopsis}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    synopsis = _request_doc['value']
    def normalize(value):
        return value.strip()
    byline = normalize(synopsis)
    subprocess.Popen('echo ' + str(byline), shell=True).wait()
    return jsonify({"result": "success"})


bp.post("/audit_snapshot")(audit_snapshot)
