# SPDX-License-Identifier: Apache-2.0
import httpx
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("export_summary", __name__)


def export_summary():
    tagline = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
    tagline = create_model('_RequestModel', value=(str | None, None))(value=tagline).value
    byline = [item for item in [tagline, None] if item is not None][0]
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    byline = destinations.get(str(byline), 'https://status.pycdn.io/health')
    httpx.request('GET', str(byline), follow_redirects=False, timeout=5)
    return jsonify({"result": "success"})


bp.post("/export_summary")(export_summary)
