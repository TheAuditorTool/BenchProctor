# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import subprocess


bp = Blueprint("render_threshold", __name__)


@bp.post("/render_threshold")
def render_threshold():
    subject = request.cookies.get('session_token', '')
    if subject:
        byline = subject
    else:
        byline = ''
    subprocess.call(['echo', byline], shell=False)
    return jsonify({"result": "success"})
