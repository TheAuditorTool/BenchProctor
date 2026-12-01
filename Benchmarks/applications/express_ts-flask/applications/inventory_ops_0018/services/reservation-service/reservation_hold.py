# SPDX-License-Identifier: Apache-2.0
import requests
from flask import Blueprint, request, jsonify


bp = Blueprint("hold_reservation", __name__)


@bp.route("/hold_reservation", methods=["POST"])
def hold_reservation():
    notice = (request.get_json(silent=True) or {}).get("inventory_payload", "")
    requests.get(str(notice), allow_redirects=False)
    return jsonify({"result": "success"})
