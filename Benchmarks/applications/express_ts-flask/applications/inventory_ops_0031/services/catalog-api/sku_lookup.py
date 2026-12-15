# SPDX-License-Identifier: Apache-2.0
import requests
from flask import Blueprint, request, jsonify


bp = Blueprint("lookup_sku", __name__)


@bp.post("/lookup_sku")
def lookup_sku():
    footnote = (request.get_json(silent=True) or {}).get("inventory_payload", "")
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    backorder = destinations.get(str(footnote), 'https://status.pycdn.io/health')
    requests.get(str(backorder), allow_redirects=False)
    return jsonify({"result": "success"})
