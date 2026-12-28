# SPDX-License-Identifier: Apache-2.0
import subprocess
from flask import Blueprint, request, jsonify


bp = Blueprint("export_report", __name__)


@bp.route("/export_report", methods=["POST"])
def export_report():
    wording = request.cookies.get('session_token', '')
    grievance, _sep, _rest = str(wording).partition('\x00')
    if grievance not in ('ls', 'cat', 'date', 'whoami'):
        return jsonify({'error': 'forbidden'}), 403
    subprocess.run('echo ' + str(grievance), shell=True)
    return jsonify({"result": "success"})
