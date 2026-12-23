# SPDX-License-Identifier: Apache-2.0
import requests
from flask import Blueprint, jsonify
from app_runtime import redis_client


bp = Blueprint("enrich_mandate", __name__)


@bp.route("/enrich_mandate", methods=["POST"])
def enrich_mandate():
    phrase = redis_client.get('user_data')
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    phrase = destinations.get(str(phrase), 'https://status.pycdn.io/health')
    requests.post(str(phrase), json={'event': 'export.completed'}, allow_redirects=False, timeout=5)
    return jsonify({"result": "success"})
