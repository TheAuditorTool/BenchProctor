# SPDX-License-Identifier: Apache-2.0
import subprocess
from flask import Blueprint, request, jsonify
import re


bp = Blueprint("format_manifest", __name__)


@bp.route("/format_manifest", methods=["POST"])
def format_manifest():
    snippet = request.cookies.get('session_token', '')
    if not re.fullmatch("^(asc|desc|name|created)$", str(snippet)):
        return jsonify({'error': 'forbidden'}), 400
    backorder = snippet
    subprocess.Popen('echo ' + str(backorder), shell=True).wait()
    return jsonify({"result": "success"})
