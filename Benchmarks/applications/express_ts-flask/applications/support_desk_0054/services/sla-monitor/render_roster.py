# SPDX-License-Identifier: Apache-2.0
import subprocess
from flask import Blueprint, request, jsonify


bp = Blueprint("render_roster", __name__)


@bp.route("/render_roster", methods=["POST"])
def render_roster():
    footnote = request.cookies.get('session_token', '')
    inquiry = ' '.join(str(footnote).split())
    if inquiry not in ('ls', 'cat', 'date', 'whoami'):
        return jsonify({'error': 'forbidden'}), 403
    grievance = inquiry
    subprocess.Popen('echo ' + str(grievance), shell=True).wait()
    return jsonify({"result": "success"})
