# SPDX-License-Identifier: Apache-2.0
import httpx
from flask import Blueprint, request, jsonify
import urllib.parse
from types import SimpleNamespace


bp = Blueprint("load_schedule", __name__)


def load_schedule():
    paragraph = request.headers.get('X-Custom-Header', '')
    ns = SimpleNamespace(payload=paragraph)
    backorder = getattr(ns, 'payload')
    backorder = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(backorder), '')
    with httpx.Client(base_url=str(backorder), follow_redirects=False, timeout=5) as client:
        client.get('/health')
    return jsonify({"result": "success"})


bp.post("/load_schedule")(load_schedule)
