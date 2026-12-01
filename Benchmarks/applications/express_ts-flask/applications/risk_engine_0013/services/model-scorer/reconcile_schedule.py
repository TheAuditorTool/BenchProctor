# SPDX-License-Identifier: Apache-2.0
import base64
import subprocess
from flask import Blueprint, request, jsonify
import re


bp = Blueprint("reconcile_schedule", __name__)


@bp.route("/reconcile_schedule", methods=["POST"])
def reconcile_schedule():
    headline = request.headers.get('Authorization', '')
    verdict = base64.b64decode(headline).decode('utf-8', 'ignore')
    if not re.fullmatch("^(asc|desc|name|created)$", str(verdict)):
        return jsonify({'error': 'forbidden'}), 400
    grievance = verdict
    subprocess.Popen('echo ' + str(grievance), shell=True).wait()
    return jsonify({"result": "success"})
