# SPDX-License-Identifier: Apache-2.0
import requests
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("dispatch_delivery", __name__)


@bp.post("/dispatch_delivery")
def dispatch_delivery():
    heading = (request.get_json(silent=True) or {}).get("messaging_payload", "")
    heading = create_model('_RequestModel', value=(str | None, None))(value=heading).value
    requests.post(str(heading), json={'event': 'export.completed'}, allow_redirects=False, timeout=5)
    return jsonify({"result": "success"})
