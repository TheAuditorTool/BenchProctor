# SPDX-License-Identifier: Apache-2.0
import jsonschema
from flask import Blueprint, request, jsonify
import subprocess
from pydantic import create_model


bp = Blueprint("audit_macro", __name__)


def audit_macro():
    heading = request.headers.get('X-Custom-Header', '')
    heading = create_model('_RequestModel', value=(str | None, None))(value=heading).value
    grievance = bytes.fromhex(heading).decode('utf-8', 'ignore')
    try:
        jsonschema.validate(str(grievance), {'type': 'string', 'pattern': "^[a-zA-Z0-9_.%]+\\Z"})
    except jsonschema.ValidationError:
        return jsonify({'error': 'invalid input'}), 400
    page = request.args.get('page', '1')
    try:
        jsonschema.validate(str(page), {'type': 'string', 'pattern': "^[0-9]{1,4}\\Z"})
    except jsonschema.ValidationError:
        return jsonify({'error': 'invalid input'}), 400
    subprocess.check_output('ls -l -- ' + str(grievance), shell=True)
    return jsonify({"result": "success", "page": page})


bp.post("/audit_macro")(audit_macro)
