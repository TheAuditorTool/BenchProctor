# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import socket
import urllib.parse


bp = Blueprint("resolve_mapping", __name__)


@bp.route("/resolve_mapping", methods=["POST"])
def resolve_mapping():
    wording = request.headers.get('Authorization', '')
    parts = str(wording).split(',')
    handshake = ' '.join(parts)
    s = socket.create_connection((urllib.parse.urlparse(str(handshake)).hostname, 80))
    s.close()
    return jsonify({"result": "success"})
