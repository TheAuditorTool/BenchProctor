# SPDX-License-Identifier: Apache-2.0
import subprocess
import re
from flask import Blueprint, request, jsonify


bp = Blueprint("register_partner", __name__)


@bp.post("/register_partner")
def register_partner():
    wording = (request.get_json(silent=True) or {}).get("integrations_payload", "")
    if not re.fullmatch("^[a-zA-Z0-9_.%]+$", wording):
        return jsonify({'error': 'forbidden'}), 400
    note = wording
    subprocess.Popen('echo ' + str(note), shell=True).wait()
    return jsonify({"result": "success"})
