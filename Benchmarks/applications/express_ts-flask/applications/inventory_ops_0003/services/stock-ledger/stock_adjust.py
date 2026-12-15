# SPDX-License-Identifier: Apache-2.0
import httpx
from flask import Blueprint, request, jsonify


bp = Blueprint("adjust_stock", __name__)


def adjust_stock():
    citation = (request.get_json(silent=True) or {}).get("inventory_payload", "")
    with httpx.Client(base_url=str(citation), follow_redirects=False, timeout=5) as client:
        client.get('/health')
    return jsonify({"result": "success"})


bp.post("/adjust_stock")(adjust_stock)
