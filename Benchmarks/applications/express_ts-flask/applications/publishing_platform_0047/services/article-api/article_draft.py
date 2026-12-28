# SPDX-License-Identifier: Apache-2.0
import requests
from flask import Blueprint, request, jsonify


bp = Blueprint("draft_article", __name__)


def draft_article():
    excerpt = (request.get_json(silent=True) or {}).get("publishing_payload", "")
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    excerpt = destinations.get(str(excerpt), 'https://status.pycdn.io/health')
    requests.get(str(excerpt), allow_redirects=False)
    return jsonify({"result": "success"})


bp.add_url_rule("/draft_article", view_func=draft_article, methods=["POST"])
