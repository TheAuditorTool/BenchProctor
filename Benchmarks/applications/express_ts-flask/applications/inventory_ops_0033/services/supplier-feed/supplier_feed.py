# SPDX-License-Identifier: Apache-2.0
import requests
from flask import Blueprint, request, jsonify


bp = Blueprint("pull_supplier_feed", __name__)


@bp.route("/pull_supplier_feed", methods=["POST"])
def pull_supplier_feed():
    preface = (request.get_json(silent=True) or {}).get("inventory_payload", "")
    requests.get(str(preface), allow_redirects=False)
    return jsonify({"result": "success"})
