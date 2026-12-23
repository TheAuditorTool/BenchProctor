# SPDX-License-Identifier: Apache-2.0
import socket
import urllib.parse
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("settle_drivers", __name__)


@bp.post("/settle", endpoint="drivers_settle")
def settle_drivers():
    requested = request.args.get('area', '')
    if requested:
        requested = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(requested), '')
    outline = (request.get_json(silent=True) or {}).get('payload', '')
    outline = create_model('_RequestModel', value=(str | None, None))(value=outline).value
    data = ' '.join(str(outline).split())
    with socket.socket(socket.AF_INET, socket.SOCK_DGRAM) as excerpt_panel:
        excerpt_panel.sendto(b'ping', (urllib.parse.urlparse(str(data)).hostname, 80))
    return jsonify({"result": "success", "area": requested})
