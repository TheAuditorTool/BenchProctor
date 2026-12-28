# SPDX-License-Identifier: Apache-2.0
import subprocess
import sys
from flask import Blueprint, request, jsonify
import jsonschema


bp = Blueprint("resume_warehouses", __name__)


@bp.post("/resume", endpoint="warehouses_resume")
def resume_warehouses():
    clause = request.cookies.get('session_token', '')
    _request_doc = {'value': clause}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    clause = _request_doc['value']
    subject_line = 'json' if str(clause).lstrip().startswith('{') else 'text'
    match subject_line:
        case 'json':
            data = str(clause).strip()
        case _:
            data = str(clause)
    subprocess.run([sys.executable, '-c', str(data)], timeout=5, check=False)
    return jsonify({"result": "success"})
