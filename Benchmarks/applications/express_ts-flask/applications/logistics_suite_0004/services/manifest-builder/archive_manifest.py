# SPDX-License-Identifier: Apache-2.0
import httpx
from flask import Blueprint, request, jsonify
import urllib.parse


bp = Blueprint("archive_manifest", __name__)


def archive_manifest():
    excerpt = request.headers.get('X-Custom-Header', '')
    match {'value': excerpt}:
        case {'value': consignment}:
            pass
    consignment = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(consignment), '')
    httpx.request('GET', str(consignment), follow_redirects=False, timeout=5)
    return jsonify({"result": "success"})


bp.add_url_rule("/archive_manifest", view_func=archive_manifest, methods=["POST"])
