# SPDX-License-Identifier: Apache-2.0
import subprocess
from flask import Blueprint, request, jsonify


bp = Blueprint("build_trace", __name__)


@bp.route("/build_trace", methods=["POST"])
def build_trace():
    notice = request.headers.get('Referer', '')
    gauge = str(notice).replace('\x00', '')
    subprocess.run('echo ' + str(gauge), shell=True)
    return jsonify({"result": "success"})
