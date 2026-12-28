# SPDX-License-Identifier: Apache-2.0
import socket
import urllib.parse
from flask import Blueprint, jsonify
from app_runtime import redis_client


bp = Blueprint("build_header", __name__)


@bp.route("/build_header", methods=["POST"])
def build_header():
    memo = redis_client.get('user_data')
    rendition = '%s' % (memo,)
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    rendition = destinations.get(str(rendition), 'https://status.pycdn.io/health')
    with socket.socket(socket.AF_INET, socket.SOCK_DGRAM) as sock:
        sock.sendto(b'ping', (urllib.parse.urlparse(str(rendition)).hostname, 80))
    return jsonify({"result": "success"})
