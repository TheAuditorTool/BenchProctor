# SPDX-License-Identifier: Apache-2.0
import subprocess
import jsonschema
from flask import Blueprint, request, jsonify


bp = Blueprint("prune_roster", __name__)


@bp.route("/prune_roster", methods=["POST"])
def prune_roster():
    subtitle = (request.get_json(silent=True) or {}).get('payload', '')
    handshake = ' '.join(str(subtitle).split())
    try:
        jsonschema.validate(str(handshake), {'type': 'string', 'pattern': "^[a-zA-Z0-9_.%]+$"})
    except jsonschema.ValidationError:
        return jsonify({'error': 'invalid input'}), 400
    notice = handshake
    subprocess.Popen('echo ' + str(notice), shell=True).wait()
    return jsonify({"result": "success"})
