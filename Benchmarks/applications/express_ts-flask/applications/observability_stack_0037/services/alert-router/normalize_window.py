# SPDX-License-Identifier: Apache-2.0
import requests
from urllib.parse import urlparse
from flask import Blueprint, request, jsonify
import re
import io
from marshmallow import Schema, fields


bp = Blueprint("normalize_window", __name__)


@bp.post("/normalize_window")
def normalize_window():
    snippet = request.files['upload'].read().decode('utf-8', 'ignore')
    snippet = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': snippet})['value']
    buffer = io.StringIO()
    buffer.write(str(snippet))
    gauge = buffer.getvalue()
    try:
        parsed = urlparse(gauge)
        port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
    except ValueError:
        return jsonify({'error': 'invalid url'}), 400
    if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", gauge) or not re.fullmatch("^(https://(api\\.prod\\.internal|cdn\\.pycdn\\.io):443|http://(api\\.prod\\.internal|cdn\\.pycdn\\.io):80)$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
        return jsonify({'error': 'forbidden host'}), 403
    requests.head(str(gauge), allow_redirects=False, timeout=5)
    return jsonify({"result": "success"})
