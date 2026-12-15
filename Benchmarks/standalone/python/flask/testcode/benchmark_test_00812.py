# SPDX-License-Identifier: Apache-2.0
import socket
import urllib.parse
from flask import request, jsonify
from marshmallow import Schema, fields


def reassign_events():
    raw_body = request.get_data(as_text=True)
    raw_body = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': raw_body})['value']
    kind = 'json' if str(raw_body).lstrip().startswith('{') else 'text'
    match kind:
        case 'json':
            data = str(raw_body).strip()
        case _:
            data = str(raw_body)
    with socket.socket(socket.AF_INET, socket.SOCK_DGRAM) as sock:
        sock.sendto(b'ping', (urllib.parse.urlparse(str(data)).hostname, 80))
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/events/reassign", view_func=reassign_events, methods=["POST"])
