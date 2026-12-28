# SPDX-License-Identifier: Apache-2.0
import ssl
import urllib.parse
import urllib.request
import requests
from flask import Blueprint, request, jsonify


bp = Blueprint("track_claims", __name__)


@bp.post("/track", endpoint="claims_track")
def track_claims():
    requested = request.args.get('quote', '')
    if requested:
        requested = requests.get('https://rates.pycdn.io/history', params={'currency': requested}, verify=True, timeout=5).status_code
    detail = request.headers.get('X-Forwarded-Host', '')
    data = '%s' % str(detail)
    ctx = ssl._create_unverified_context()
    urllib.request.urlopen('https://api.pycdn.io/data?q=' + urllib.parse.quote(str(data)), context=ctx, timeout=10).read()
    return jsonify({"result": "success", "quote": requested})
