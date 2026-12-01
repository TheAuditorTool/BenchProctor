# SPDX-License-Identifier: Apache-2.0
import subprocess
import re
from flask import Blueprint, request, jsonify


bp = Blueprint("resolve_threshold", __name__)


@bp.route("/resolve_threshold", methods=["POST"])
def resolve_threshold():
    transcript = (request.get_json(silent=True) or {}).get('payload', '')
    if transcript:
        backorder = transcript
    else:
        backorder = ''
    if not re.fullmatch("^[a-zA-Z0-9_.%]+$", backorder):
        return jsonify({'error': 'forbidden'}), 400
    voucher = backorder
    subprocess.Popen('echo ' + str(voucher), shell=True).wait()
    return jsonify({"result": "success"})
