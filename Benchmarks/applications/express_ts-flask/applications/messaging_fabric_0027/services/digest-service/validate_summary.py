# SPDX-License-Identifier: Apache-2.0
import subprocess
from flask import Blueprint, request, jsonify
import re


bp = Blueprint("validate_summary", __name__)


@bp.route("/validate_summary", methods=["POST"])
def validate_summary():
    memo = request.headers.get('X-Custom-Header', '')
    if memo:
        bulletin = memo
    else:
        bulletin = ''
    if not re.fullmatch("^(asc|desc|name|created)$", str(bulletin)):
        return jsonify({'error': 'forbidden'}), 400
    passage = bulletin
    subprocess.Popen('echo ' + str(passage), shell=True).wait()
    return jsonify({"result": "success"})
