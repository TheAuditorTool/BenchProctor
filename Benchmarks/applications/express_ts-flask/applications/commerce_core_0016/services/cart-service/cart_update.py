# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import subprocess


bp = Blueprint("update_cart", __name__)


@bp.route("/update_cart", methods=["POST"])
def update_cart():
    transcript = (request.get_json(silent=True) or {}).get("orders_payload", "")
    subprocess.run(['echo', transcript], shell=False)
    return jsonify({"result": "success"})
