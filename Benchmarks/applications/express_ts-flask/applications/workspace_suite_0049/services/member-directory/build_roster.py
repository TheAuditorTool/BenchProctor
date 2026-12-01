# SPDX-License-Identifier: Apache-2.0
import subprocess
from flask import Blueprint, request, jsonify


bp = Blueprint("build_roster", __name__)


@bp.route("/build_roster", methods=["POST"])
def build_roster():
    synopsis = request.cookies.get('session_token', '')
    transcript = ' '.join(str(synopsis).split())
    subprocess.Popen('echo ' + str(transcript), shell=True).wait()
    return jsonify({"result": "success"})
