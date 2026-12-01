# SPDX-License-Identifier: Apache-2.0
import requests
from flask import Blueprint, request, jsonify


bp = Blueprint("fill_template", __name__)


@bp.route("/fill_template", methods=["POST"])
def fill_template():
    transcript = (request.get_json(silent=True) or {}).get("documents_payload", "")
    requests.get(str(transcript), allow_redirects=False)
    return jsonify({"result": "success"})
