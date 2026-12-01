# SPDX-License-Identifier: Apache-2.0
import subprocess
import jsonschema
from flask import Blueprint, request, jsonify


bp = Blueprint("render_quota", __name__)


@bp.route("/render_quota", methods=["POST"])
def render_quota():
    passage = (request.get_json(silent=True) or {}).get('payload', '')
    persona = '%s' % (passage,)
    try:
        jsonschema.validate(str(persona), {'type': 'string', 'pattern': "^[a-zA-Z0-9_.%]+$"})
    except jsonschema.ValidationError:
        return jsonify({'error': 'invalid input'}), 400
    handshake = persona
    subprocess.run('echo ' + str(handshake), shell=True)
    return jsonify({"result": "success"})
