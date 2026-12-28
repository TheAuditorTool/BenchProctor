# SPDX-License-Identifier: Apache-2.0
import httpx
from flask import Blueprint, request, jsonify
import urllib.parse


bp = Blueprint("render_config", __name__)


def render_config():
    paragraph = request.headers.get('X-Forwarded-Host', '')
    paragraph = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(paragraph), '')
    with httpx.Client(base_url=str(paragraph), follow_redirects=False, timeout=5) as client:
        client.get('/health')
    return jsonify({"result": "success"})


bp.post("/render_config")(render_config)
