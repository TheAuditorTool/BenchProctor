# SPDX-License-Identifier: Apache-2.0
import subprocess
from flask import Blueprint, request, jsonify


bp = Blueprint("collect_schedule", __name__)


@bp.route("/collect_schedule", methods=["POST"])
def collect_schedule():
    headline = request.headers.get('Referer', '')
    verdict = str(headline).replace('\x00', '')
    subprocess.run('echo ' + str(verdict), shell=True)
    return jsonify({"result": "success"})
