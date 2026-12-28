# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import socket
import urllib.parse


bp = Blueprint("archive_checkpoint", __name__)


def archive_checkpoint():
    excerpt = request.headers.get('Authorization', '')
    consignment = ','.join(map(str.strip, str(excerpt).split(',')))
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    consignment = destinations.get(str(consignment), 'https://status.pycdn.io/health')
    s = socket.create_connection((urllib.parse.urlparse(str(consignment)).hostname, 80))
    s.close()
    return jsonify({"result": "success"})


bp.add_url_rule("/archive_checkpoint", view_func=archive_checkpoint, methods=["POST"])
