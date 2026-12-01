# SPDX-License-Identifier: Apache-2.0
import subprocess
import re
from flask import Blueprint, request, jsonify


bp = Blueprint("summarize_profile", __name__)


@bp.route("/summarize_profile", methods=["POST"])
def summarize_profile():
    blurb = request.form.get('field', '')
    def normalize(value):
        return value.strip()
    inquiry = normalize(blurb)
    if not re.fullmatch("^[a-zA-Z0-9_.%]+$", inquiry):
        return jsonify({'error': 'forbidden'}), 400
    grievance = inquiry
    subprocess.run('echo ' + str(grievance), shell=True)
    return jsonify({"result": "success"})
