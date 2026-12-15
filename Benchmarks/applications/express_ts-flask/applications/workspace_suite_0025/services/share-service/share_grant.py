# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import subprocess
import jsonschema


bp = Blueprint("grant_share", __name__)


def grant_share():
    subject = (request.get_json(silent=True) or {}).get("workspace_payload", "")
    _request_doc = {'value': subject}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    subject = _request_doc['value']
    subprocess.check_output('ls -l -- ' + str(subject), shell=True)
    return jsonify({"result": "success"})


bp.post("/grant_share")(grant_share)
