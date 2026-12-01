# SPDX-License-Identifier: Apache-2.0
import subprocess
from flask import Blueprint, request, jsonify


bp = Blueprint("rotate_receipt", __name__)


@bp.route("/rotate_receipt", methods=["POST"])
def rotate_receipt():
    remark = request.cookies.get('session_token', '')
    remittance, _sep, _rest = str(remark).partition('\x00')
    subprocess.Popen('echo ' + str(remittance), shell=True).wait()
    return jsonify({"result": "success"})
