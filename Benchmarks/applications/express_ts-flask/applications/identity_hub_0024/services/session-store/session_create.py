# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import socket
import urllib.parse


bp = Blueprint("create_session", __name__)


def create_session():
    subtitle = (request.get_json(silent=True) or {}).get("identity_payload", "")
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    subtitle = destinations.get(str(subtitle), 'https://status.pycdn.io/health')
    s = socket.create_connection((urllib.parse.urlparse(str(subtitle)).hostname, 80))
    s.close()
    return jsonify({"result": "success"})


bp.post("/create_session")(create_session)
