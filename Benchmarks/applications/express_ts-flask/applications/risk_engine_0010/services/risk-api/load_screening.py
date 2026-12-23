# SPDX-License-Identifier: Apache-2.0
import httpx
from urllib.parse import urlparse
from flask import Blueprint, request, jsonify
import re
from marshmallow import Schema, fields


bp = Blueprint("load_screening", __name__)


@bp.post("/load_screening")
def load_screening():
    passage = request.get_data(as_text=True)
    passage = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': passage})['value']
    verdict = [item for item in [passage, None] if item is not None][0]
    try:
        parsed = urlparse(verdict)
        port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
    except ValueError:
        return jsonify({'error': 'invalid url'}), 400
    if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", verdict) or not re.fullmatch("^(https://(api\\.prod\\.internal|cdn\\.pycdn\\.io):443|http://(api\\.prod\\.internal|cdn\\.pycdn\\.io):80)$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
        return jsonify({'error': 'forbidden host'}), 403
    httpx.request('GET', str(verdict), follow_redirects=False, timeout=5)
    return jsonify({"result": "success"})
