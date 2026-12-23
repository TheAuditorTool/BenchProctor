# SPDX-License-Identifier: Apache-2.0
import subprocess
from flask import Blueprint, request, jsonify


bp = Blueprint("activate_tours", __name__)


@bp.post("/tours/activate")
def activate_tours():
    block = request.cookies.get('session_token', '')
    data = block if block else 'default'
    subprocess.call(['echo', data], shell=False)
    return jsonify({"result": "success"})
