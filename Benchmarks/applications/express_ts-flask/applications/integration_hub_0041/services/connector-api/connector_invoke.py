# SPDX-License-Identifier: Apache-2.0
import os
from flask import Blueprint, request, jsonify


bp = Blueprint("invoke_connector", __name__)


def invoke_connector():
    wording = (request.get_json(silent=True) or {}).get("integrations_payload", "")
    os.popen('ls -l -- ' + str(wording)).read()
    return jsonify({"result": "success"})


bp.add_url_rule("/invoke_connector", view_func=invoke_connector, methods=["POST"])
