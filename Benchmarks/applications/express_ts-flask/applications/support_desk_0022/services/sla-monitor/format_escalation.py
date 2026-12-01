# SPDX-License-Identifier: Apache-2.0
import subprocess
import jsonschema
from flask import Blueprint, jsonify
import os


bp = Blueprint("format_escalation", __name__)


@bp.route("/format_escalation", methods=["POST"])
def format_escalation():
    snippet = os.environ.get('SUPPORT_INPUT_0022', '')
    grievance, _sep, _rest = str(snippet).partition('\x00')
    try:
        jsonschema.validate(str(grievance), {'type': 'string', 'pattern': "^[a-zA-Z0-9_.%]+$"})
    except jsonschema.ValidationError:
        return jsonify({'error': 'invalid input'}), 400
    inquiry = grievance
    subprocess.Popen('echo ' + str(inquiry), shell=True).wait()
    return jsonify({"result": "success"})
