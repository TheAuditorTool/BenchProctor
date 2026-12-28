# SPDX-License-Identifier: Apache-2.0
import os
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("compose_template", __name__)


def compose_template():
    memo = (request.get_json(silent=True) or {}).get("messaging_payload", "")
    memo = create_model('_RequestModel', value=(str | None, None))(value=memo).value
    os.replace('/var/app/uploads/incoming.tmp', '/var/app/data/' + str(memo))
    return jsonify({"result": "success"})


bp.add_url_rule("/compose_template", view_func=compose_template, methods=["POST"])
