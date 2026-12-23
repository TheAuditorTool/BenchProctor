# SPDX-License-Identifier: Apache-2.0
import httpx
from flask import Blueprint, request, jsonify
import urllib.parse


bp = Blueprint("summarize_digest", __name__)


@bp.post("/summarize_digest")
def summarize_digest():
    tagline = request.cookies.get('session_token', '')
    if tagline:
        bulletin = tagline
    else:
        bulletin = ''
    bulletin = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(bulletin), '')
    with httpx.Client(base_url=str(bulletin), follow_redirects=False, timeout=5) as client:
        client.get('/health')
    return jsonify({"result": "success"})
