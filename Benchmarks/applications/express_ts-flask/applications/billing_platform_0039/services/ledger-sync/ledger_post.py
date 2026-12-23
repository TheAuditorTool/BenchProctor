# SPDX-License-Identifier: Apache-2.0
import requests
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("post_ledger_entry", __name__)


@bp.route("/post_ledger_entry", methods=["POST"])
def post_ledger_entry():
    dunning = (request.get_json(silent=True) or {}).get("billing_payload", "")
    dunning = create_model('_RequestModel', value=(str | None, None))(value=dunning).value
    requests.post(str(dunning), json={'event': 'export.completed'}, allow_redirects=False, timeout=5)
    return jsonify({"result": "success"})
