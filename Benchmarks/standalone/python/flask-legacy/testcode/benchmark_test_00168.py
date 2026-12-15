# SPDX-License-Identifier: Apache-2.0
import subprocess
from flask import Blueprint, request, jsonify
import jsonschema


bp = Blueprint("duplicate_enrollments", __name__)


@bp.post("/duplicate", endpoint="enrollments_duplicate")
def duplicate_enrollments():
    forwarded_host = request.headers.get('X-Forwarded-Host', '')
    _request_doc = {'value': forwarded_host}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    forwarded_host = _request_doc['value']
    data = '{}'.format(forwarded_host)
    subprocess.Popen('echo ' + str(data), shell=True).wait()
    return jsonify({"result": "success"})
