# SPDX-License-Identifier: Apache-2.0
import httpx
from flask import Blueprint, request, jsonify


bp = Blueprint("capture_payment", __name__)


def capture_payment():
    arrears = (request.get_json(silent=True) or {}).get("billing_payload", "")
    with httpx.Client(base_url=str(arrears), follow_redirects=False, timeout=5) as client:
        client.get('/health')
    return jsonify({"result": "success"})


bp.post("/capture_payment")(capture_payment)
