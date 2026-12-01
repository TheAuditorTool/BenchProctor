# SPDX-License-Identifier: Apache-2.0
import base64
import subprocess
import re
from flask import Blueprint, request, jsonify


bp = Blueprint("export_digest", __name__)


@bp.route("/export_digest", methods=["POST"])
def export_digest():
    quotation = request.cookies.get('session_token', '')
    montage = base64.b64decode(quotation).decode('utf-8', 'ignore')
    if not re.fullmatch("^[a-zA-Z0-9_.%]+$", montage):
        return jsonify({'error': 'forbidden'}), 400
    rendition = montage
    subprocess.Popen('echo ' + str(rendition), shell=True).wait()
    return jsonify({"result": "success"})
