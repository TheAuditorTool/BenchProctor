# SPDX-License-Identifier: Apache-2.0
import requests
from flask import Blueprint, request, jsonify


bp = Blueprint("render_ledger", __name__)


def render_ledger():
    paragraph = request.headers.get('X-Custom-Header', '')
    kind = 'json' if str(paragraph).lstrip().startswith('{') else 'text'
    match kind:
        case 'json':
            tagline = str(paragraph).strip()
        case _:
            tagline = str(paragraph)
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    tagline = destinations.get(str(tagline), 'https://status.pycdn.io/health')
    requests.post(str(tagline), json={'event': 'export.completed'}, allow_redirects=False, timeout=5)
    return jsonify({"result": "success"})


bp.add_url_rule("/render_ledger", view_func=render_ledger, methods=["POST"])
