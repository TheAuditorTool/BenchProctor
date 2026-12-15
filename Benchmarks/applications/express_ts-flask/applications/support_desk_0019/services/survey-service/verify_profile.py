# SPDX-License-Identifier: Apache-2.0
import json
import subprocess
from flask import Blueprint, request, jsonify
import re
from pydantic import create_model


bp = Blueprint("verify_profile", __name__)


@bp.route("/verify_profile", methods=["POST"])
def verify_profile():
    note = (request.get_json(silent=True) or {}).get('payload', '')
    note = create_model('_RequestModel', value=(str | None, None))(value=note).value
    grievance = json.loads(note).get('value', '')
    if not re.fullmatch("^(asc|desc|name|created)$", str(grievance)):
        return jsonify({'error': 'forbidden'}), 400
    inquiry = grievance
    subprocess.Popen('echo ' + str(inquiry), shell=True).wait()
    return jsonify({"result": "success"})
