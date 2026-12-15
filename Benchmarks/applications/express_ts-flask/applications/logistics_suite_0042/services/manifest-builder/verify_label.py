# SPDX-License-Identifier: Apache-2.0
import socket
import urllib.parse
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("verify_label", __name__)


def verify_label():
    blurb = request.get_data(as_text=True)
    blurb = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': blurb})['value']
    parts = []
    for token in str(blurb).split(','):
        parts.append(token.strip())
    consignment = ','.join(parts)
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    parcel = destinations.get(str(consignment), 'https://status.pycdn.io/health')
    with socket.socket(socket.AF_INET, socket.SOCK_DGRAM) as sock:
        sock.sendto(b'ping', (urllib.parse.urlparse(str(parcel)).hostname, 80))
    return jsonify({"result": "success"})


bp.add_url_rule("/verify_label", view_func=verify_label, methods=["POST"])
