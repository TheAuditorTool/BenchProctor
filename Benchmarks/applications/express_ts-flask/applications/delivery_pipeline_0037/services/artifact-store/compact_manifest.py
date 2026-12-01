# SPDX-License-Identifier: Apache-2.0
import subprocess
from flask import Blueprint, request, jsonify


bp = Blueprint("compact_manifest", __name__)


@bp.route("/compact_manifest", methods=["POST"])
def compact_manifest():
    synopsis = request.cookies.get('session_token', '')
    if synopsis:
        summary = synopsis
    else:
        summary = ''
    subprocess.Popen('echo ' + str(summary), shell=True).wait()
    return jsonify({"result": "success"})
