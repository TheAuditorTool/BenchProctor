# SPDX-License-Identifier: Apache-2.0
import requests
from flask import Blueprint, request, jsonify


bp = Blueprint("queue_retry", __name__)


def queue_retry():
    headline = (request.get_json(silent=True) or {}).get("integrations_payload", "")
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    headline = destinations.get(str(headline), 'https://status.pycdn.io/health')
    requests.post(str(headline), json={'event': 'export.completed'}, allow_redirects=False, timeout=5)
    return jsonify({"result": "success"})


bp.post("/queue_retry")(queue_retry)
