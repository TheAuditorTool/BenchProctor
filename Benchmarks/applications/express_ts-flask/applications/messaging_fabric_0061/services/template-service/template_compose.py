# SPDX-License-Identifier: Apache-2.0
import requests
from flask import Blueprint, request, jsonify


bp = Blueprint("compose_template", __name__)


@bp.route("/compose_template", methods=["POST"])
def compose_template():
    snippet = (request.get_json(silent=True) or {}).get("messaging_payload", "")
    requests.get(str(snippet), allow_redirects=False)
    return jsonify({"result": "success"})
