# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import subprocess
import jsonschema


bp = Blueprint("export_approval", __name__)


def export_approval():
    passage = request.headers.get('Authorization', '')
    _request_doc = {'value': passage}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    passage = _request_doc['value']
    if passage:
        heading = passage
    else:
        heading = ''
    subprocess.run(['sh'], input='ls -l -- ' + str(heading), text=True, capture_output=True)
    return jsonify({"result": "success"})


bp.add_url_rule("/export_approval", view_func=export_approval, methods=["POST"])
