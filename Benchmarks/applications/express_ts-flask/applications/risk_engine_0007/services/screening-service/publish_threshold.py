# SPDX-License-Identifier: Apache-2.0
import requests
from urllib.parse import urlparse
from flask import Blueprint, request, jsonify
import re
from marshmallow import Schema, fields


bp = Blueprint("publish_threshold", __name__)


def publish_threshold():
    headline = request.files['upload'].read().decode('utf-8', 'ignore')
    headline = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': headline})['value']
    parts = str(headline).split(',')
    verdict = ' '.join(parts)
    try:
        parsed = urlparse(verdict)
        port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
    except ValueError:
        return jsonify({'error': 'invalid url'}), 400
    if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", verdict) or not re.fullmatch("^(https://(api\\.prod\\.internal|cdn\\.pycdn\\.io):443|http://(api\\.prod\\.internal|cdn\\.pycdn\\.io):80)$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
        return jsonify({'error': 'forbidden host'}), 403
    requests.head(str(verdict), allow_redirects=False, timeout=5)
    return jsonify({"result": "success"})


bp.add_url_rule("/publish_threshold", view_func=publish_threshold, methods=["POST"])
