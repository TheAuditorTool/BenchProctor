# SPDX-License-Identifier: Apache-2.0
import subprocess
from flask import Blueprint, request, jsonify


bp = Blueprint("fetch_window", __name__)


def fetch_window():
    subject = request.cookies.get('session_token', '')
    strip_value = lambda v: v.strip()
    arrears = strip_value(subject)
    subprocess.check_output(['ls', '-l', '--', arrears])
    return jsonify({"result": "success"})


bp.add_url_rule("/fetch_window", view_func=fetch_window, methods=["POST"])
