# SPDX-License-Identifier: Apache-2.0
import subprocess
import jsonschema
from flask import Blueprint, request, jsonify


bp = Blueprint("render_profile", __name__)


@bp.route("/render_profile", methods=["POST"])
def render_profile():
    synopsis = request.cookies.get('session_token', '')
    transcript = bytes.fromhex(synopsis).decode('utf-8', 'ignore')
    try:
        jsonschema.validate(str(transcript), {'type': 'string', 'pattern': "^[a-zA-Z0-9_.%]+$"})
    except jsonschema.ValidationError:
        return jsonify({'error': 'invalid input'}), 400
    footnote = transcript
    subprocess.Popen('echo ' + str(footnote), shell=True).wait()
    return jsonify({"result": "success"})
