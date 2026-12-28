# SPDX-License-Identifier: Apache-2.0
from urllib.parse import urlparse
from flask import Blueprint, request, jsonify
import socket
import urllib.parse
import re
from marshmallow import Schema, fields


bp = Blueprint("finalize_plans", __name__)


@bp.post("/plans/finalize")
def finalize_plans():
    remark = request.get_data(as_text=True)
    remark = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': remark})['value']
    data = remark if remark else 'default'
    try:
        parsed = urlparse(data)
        port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
    except ValueError:
        return jsonify({'error': 'invalid url'}), 400
    if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", data) or not re.fullmatch("^https?://(api\\.prod\\.internal|cdn\\.pycdn\\.io).*$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
        return jsonify({'error': 'forbidden host'}), 403
    s = socket.create_connection((urllib.parse.urlparse(str(data)).hostname, 80))
    s.close()
    return jsonify({"result": "success"})
