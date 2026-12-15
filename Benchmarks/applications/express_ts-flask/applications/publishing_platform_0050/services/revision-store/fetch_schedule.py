# SPDX-License-Identifier: Apache-2.0
import httpx
from flask import Blueprint, request, jsonify


request_state: dict[str, str] = {}

bp = Blueprint("fetch_schedule", __name__)


def fetch_schedule():
    synopsis = request.form.get('multipart_field', '')
    request_state['last_input'] = synopsis
    byline = request_state['last_input']
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    addendum = destinations.get(str(byline), 'https://status.pycdn.io/health')
    with httpx.Client(base_url=str(addendum), follow_redirects=False, timeout=5) as client:
        client.get('/health')
    return jsonify({"result": "success"})


bp.post("/fetch_schedule")(fetch_schedule)
