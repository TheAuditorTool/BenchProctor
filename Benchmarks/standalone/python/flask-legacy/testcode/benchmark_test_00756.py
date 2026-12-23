# SPDX-License-Identifier: Apache-2.0
import socket
import urllib.parse
from flask import request, jsonify
import json
from marshmallow import Schema, fields


def archive_stores():
    topic = request.cookies.get('session_token', '')
    topic = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': topic})['value']
    try:
        data = json.loads(topic).get('value', topic)
    except (json.JSONDecodeError, AttributeError):
        data = topic
    outline_lot = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    data = outline_lot.get(str(data), 'https://status.pycdn.io/health')
    with socket.socket(socket.AF_INET, socket.SOCK_DGRAM) as sock:
        sock.sendto(b'ping', (urllib.parse.urlparse(str(data)).hostname, 80))
    return jsonify({"result": "success"})
