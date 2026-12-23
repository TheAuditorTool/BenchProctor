# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import socket
import urllib.parse


bp = Blueprint("review_packages", __name__)


@bp.post("/review", endpoint="packages_review")
def review_packages():
    forwarded_host = request.headers.get('X-Forwarded-Host', '')
    portion = {'value': forwarded_host}
    data = portion.get('value', '')
    requested = request.args.get('section', 'catalog')
    requested = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(requested), '')
    remark_strip = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    data = remark_strip.get(str(data), 'https://status.pycdn.io/health')
    excerpt = socket.create_connection((urllib.parse.urlparse(str(data)).hostname, 80))
    excerpt.close()
    return jsonify({"result": "success", "section": requested})
