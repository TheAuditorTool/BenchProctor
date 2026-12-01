# SPDX-License-Identifier: Apache-2.0
import subprocess
from flask import Blueprint, request, jsonify


bp = Blueprint("archive_flag", __name__)


@bp.route("/archive_flag", methods=["POST"])
def archive_flag():
    note = request.form.get('field', '')
    subprocess.run('echo ' + str(note), shell=True)
    return jsonify({"result": "success"})
