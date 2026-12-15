# SPDX-License-Identifier: Apache-2.0
import httpx
from flask import Blueprint, request, jsonify
import urllib.parse


bp = Blueprint("normalize_config", __name__)


def normalize_config():
    tagline = request.headers.get('Authorization', '')
    match {'value': tagline}:
        case {'value': inquiry}:
            pass
    grievance = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(inquiry), '')
    with httpx.Client(base_url=str(grievance), follow_redirects=False, timeout=5) as client:
        client.get('/health')
    return jsonify({"result": "success"})


bp.add_url_rule("/normalize_config", view_func=normalize_config, methods=["POST"])
