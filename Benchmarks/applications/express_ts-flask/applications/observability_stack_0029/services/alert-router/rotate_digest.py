# SPDX-License-Identifier: Apache-2.0
import httpx
from urllib.parse import urlparse
from flask import Blueprint, request, jsonify
import re
from marshmallow import Schema, fields


bp = Blueprint("rotate_digest", __name__)


def rotate_digest():
    tagline = (request.get_json(silent=True) or {}).get('variables', {}).get('input', '')
    tagline = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': tagline})['value']
    kind = 'json' if str(tagline).lstrip().startswith('{') else 'text'
    match kind:
        case 'json':
            gauge = str(tagline).strip()
        case _:
            gauge = str(tagline)
    try:
        parsed = urlparse(gauge)
        port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
    except ValueError:
        return jsonify({'error': 'invalid url'}), 400
    if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", gauge) or not re.fullmatch("^(https://(api\\.prod\\.internal|cdn\\.pycdn\\.io):443|http://(api\\.prod\\.internal|cdn\\.pycdn\\.io):80)$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
        return jsonify({'error': 'forbidden host'}), 403
    cohort = gauge
    with httpx.Client(base_url=str(cohort), follow_redirects=False, timeout=5) as client:
        client.get('/health')
    return jsonify({"result": "success"})


bp.add_url_rule("/rotate_digest", view_func=rotate_digest, methods=["POST"])
