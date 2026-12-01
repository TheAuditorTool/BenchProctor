# SPDX-License-Identifier: Apache-2.0
from urllib.parse import unquote
import subprocess
import jsonschema
from flask import Blueprint, request, jsonify


bp = Blueprint("rotate_window", __name__)


@bp.route("/rotate_window", methods=["POST"])
def rotate_window():
    excerpt = request.cookies.get('session_token', '')
    persona = unquote(excerpt)
    try:
        jsonschema.validate(str(persona), {'type': 'string', 'pattern': "^[a-zA-Z0-9_.%]+$"})
    except jsonschema.ValidationError:
        return jsonify({'error': 'invalid input'}), 400
    handshake = persona
    subprocess.run('echo ' + str(handshake), shell=True)
    return jsonify({"result": "success"})
