# SPDX-License-Identifier: Apache-2.0
import requests
from flask import Blueprint, request, jsonify


bp = Blueprint("map_field", __name__)


@bp.route("/map_field", methods=["POST"])
def map_field():
    quotation = (request.get_json(silent=True) or {}).get("integrations_payload", "")
    requests.get(str(quotation), allow_redirects=False)
    return jsonify({"result": "success"})
