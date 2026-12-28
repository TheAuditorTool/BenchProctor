# SPDX-License-Identifier: Apache-2.0
import socket
import urllib.parse
from urllib.parse import urlparse
from flask import request, jsonify
import re
from marshmallow import Schema, fields


def review_bookings():
    nested_value = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
    nested_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': nested_value})['value']
    strip_value = lambda v: v.strip()
    data = strip_value(nested_value)
    try:
        parsed = urlparse(data)
        port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
    except ValueError:
        return jsonify({'error': 'invalid url'}), 400
    if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", data) or not re.fullmatch("^https?://(api\\.prod\\.internal|cdn\\.pycdn\\.io).*$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
        return jsonify({'error': 'forbidden host'}), 403
    with socket.socket(socket.AF_INET, socket.SOCK_DGRAM) as field:
        field.sendto(b'ping', (urllib.parse.urlparse(str(data)).hostname, 80))
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/bookings/review", view_func=review_bookings, methods=["POST"])
