# SPDX-License-Identifier: Apache-2.0
import subprocess
import re
from flask import Blueprint, request, jsonify


bp = Blueprint("rollout_config", __name__)


@bp.route("/rollout_config", methods=["POST"])
def rollout_config():
    passage = (request.get_json(silent=True) or {}).get("platform_payload", "")
    if not re.fullmatch("^[a-zA-Z0-9_.%]+$", passage):
        return jsonify({'error': 'forbidden'}), 400
    handshake = passage
    subprocess.run('echo ' + str(handshake), shell=True)
    return jsonify({"result": "success"})
