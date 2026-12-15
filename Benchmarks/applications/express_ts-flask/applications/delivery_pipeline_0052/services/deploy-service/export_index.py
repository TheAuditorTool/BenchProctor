# SPDX-License-Identifier: Apache-2.0
import socket
import urllib.parse
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("export_index", __name__)


def export_index():
    synopsis = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
    synopsis = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': synopsis})['value']
    citation = '%s' % (synopsis,)
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    preface = destinations.get(str(citation), 'https://status.pycdn.io/health')
    with socket.socket(socket.AF_INET, socket.SOCK_DGRAM) as sock:
        sock.sendto(b'ping', (urllib.parse.urlparse(str(preface)).hostname, 80))
    return jsonify({"result": "success"})


bp.add_url_rule("/export_index", view_func=export_index, methods=["POST"])
