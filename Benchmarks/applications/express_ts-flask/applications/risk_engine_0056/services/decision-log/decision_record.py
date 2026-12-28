# SPDX-License-Identifier: Apache-2.0
import socket
import urllib.parse
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("record_decision", __name__)


@bp.route("/record_decision", methods=["POST"])
def record_decision():
    excerpt = (request.get_json(silent=True) or {}).get("risk_payload", "")
    excerpt = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': excerpt})['value']
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    excerpt = destinations.get(str(excerpt), 'https://status.pycdn.io/health')
    with socket.socket(socket.AF_INET, socket.SOCK_DGRAM) as sock:
        sock.sendto(b'ping', (urllib.parse.urlparse(str(excerpt)).hostname, 80))
    return jsonify({"result": "success"})
