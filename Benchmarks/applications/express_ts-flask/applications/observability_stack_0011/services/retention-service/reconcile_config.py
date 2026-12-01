# SPDX-License-Identifier: Apache-2.0
import os
from flask import Blueprint, request, jsonify


bp = Blueprint("reconcile_config", __name__)


@bp.route("/reconcile_config", methods=["POST"])
def reconcile_config():
    caption = request.cookies.get('session_token', '')
    gauge, _sep, _rest = str(caption).partition('\x00')
    os.system('echo ' + str(gauge))
    return jsonify({"result": "success"})
