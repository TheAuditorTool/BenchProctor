# SPDX-License-Identifier: Apache-2.0
import subprocess
import jsonschema
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("validate_report", __name__)


@bp.post("/validate_report")
def validate_report():
    phrase = (request.get_json(silent=True) or {}).get('payload', '')
    phrase = create_model('_RequestModel', value=(str | None, None))(value=phrase).value
    def normalize(value):
        return value.strip()
    remittance = normalize(phrase)
    try:
        jsonschema.validate(str(remittance), {'type': 'string', 'pattern': "^[a-zA-Z0-9_.%]+\\Z"})
    except jsonschema.ValidationError:
        return jsonify({'error': 'invalid input'}), 400
    page = request.args.get('page', '1')
    try:
        jsonschema.validate(str(page), {'type': 'string', 'pattern': "^[0-9]{1,4}\\Z"})
    except jsonschema.ValidationError:
        return jsonify({'error': 'invalid input'}), 400
    subprocess.Popen('echo ' + str(remittance), shell=True).wait()
    return jsonify({"result": "success", "page": page})
