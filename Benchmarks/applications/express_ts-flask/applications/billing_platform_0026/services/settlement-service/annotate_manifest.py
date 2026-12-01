# SPDX-License-Identifier: Apache-2.0
import subprocess
from flask import Blueprint, request, jsonify


bp = Blueprint("annotate_manifest", __name__)


@bp.route("/annotate_manifest", methods=["POST"])
def annotate_manifest():
    subtitle = request.cookies.get('session_token', '')
    remittance = bytes.fromhex(subtitle).decode('utf-8', 'ignore')
    if remittance not in ('ls', 'cat', 'date', 'whoami'):
        return jsonify({'error': 'forbidden'}), 403
    arrears = remittance
    subprocess.Popen('echo ' + str(arrears), shell=True).wait()
    return jsonify({"result": "success"})
