# SPDX-License-Identifier: Apache-2.0
import subprocess
from flask import Blueprint, request, jsonify


bp = Blueprint("resolve_report", __name__)


def resolve_report():
    phrase = request.cookies.get('session_token', '')
    addendum = str(phrase).replace('\x00', '')
    subprocess.run(['echo', addendum], shell=False)
    return jsonify({"result": "success"})


bp.add_url_rule("/resolve_report", view_func=resolve_report, methods=["POST"])
