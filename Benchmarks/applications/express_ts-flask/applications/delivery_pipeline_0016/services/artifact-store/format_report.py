# SPDX-License-Identifier: Apache-2.0
import socket
import urllib.parse
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("format_report", __name__)


@bp.post("/format_report")
def format_report():
    synopsis = request.get_data(as_text=True)
    synopsis = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': synopsis})['value']
    pending = list(str(synopsis).split(','))
    collected = []
    while pending:
        collected.append(pending.pop(0).strip())
    summary = ','.join(collected)
    with socket.socket(socket.AF_INET, socket.SOCK_DGRAM) as sock:
        sock.sendto(b'ping', (urllib.parse.urlparse(str(summary)).hostname, 80))
    return jsonify({"result": "success"})
