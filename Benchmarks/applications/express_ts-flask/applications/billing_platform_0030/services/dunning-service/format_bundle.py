# SPDX-License-Identifier: Apache-2.0
import subprocess
from flask import Blueprint, request, jsonify


bp = Blueprint("format_bundle", __name__)


@bp.route("/format_bundle", methods=["POST"])
def format_bundle():
    snippet = request.get_data(as_text=True)
    arrears = snippet if snippet else 'default'
    subprocess.Popen('echo ' + str(arrears), shell=True).wait()
    return jsonify({"result": "success"})
