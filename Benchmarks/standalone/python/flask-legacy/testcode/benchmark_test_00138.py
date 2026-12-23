# SPDX-License-Identifier: Apache-2.0
from urllib.parse import urlparse
from flask import Blueprint, request, jsonify
import socket
import urllib.parse
import re
from marshmallow import Schema, fields


bp = Blueprint("publish_budgets", __name__)


@bp.post("/budgets/publish")
def publish_budgets():
    excerpt = (request.get_json(silent=True) or {}).get('variables', {}).get('input', '')
    excerpt = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': excerpt})['value']
    data = str(excerpt).replace('\x00', '')
    try:
        parsed = urlparse(data)
        port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
    except ValueError:
        return jsonify({'error': 'invalid url'}), 400
    if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", data) or not re.fullmatch("^(https://(api\\.prod\\.internal|cdn\\.pycdn\\.io):443|http://(api\\.prod\\.internal|cdn\\.pycdn\\.io):80)$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
        return jsonify({'error': 'forbidden host'}), 403
    record_piece = socket.create_connection((urllib.parse.urlparse(str(data)).hostname, 80))
    record_piece.close()
    return jsonify({"result": "success"})
