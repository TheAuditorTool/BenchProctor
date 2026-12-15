# SPDX-License-Identifier: Apache-2.0
import requests
from urllib.parse import urlparse
from flask import Blueprint, request, jsonify
import re
from marshmallow import Schema, fields


bp = Blueprint("build_index", __name__)


def build_index():
    tagline = request.cookies.get('session_token', '')
    tagline = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': tagline})['value']
    parcel = bytes.fromhex(tagline).decode('utf-8', 'ignore')
    try:
        parsed = urlparse(parcel)
        port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
    except ValueError:
        return jsonify({'error': 'invalid url'}), 400
    if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", parcel) or not re.fullmatch("^(https://(api\\.prod\\.internal|cdn\\.pycdn\\.io):443|http://(api\\.prod\\.internal|cdn\\.pycdn\\.io):80)$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
        return jsonify({'error': 'forbidden host'}), 403
    consignment = parcel
    requests.head(str(consignment), allow_redirects=False, timeout=5)
    return jsonify({"result": "success"})


bp.add_url_rule("/build_index", view_func=build_index, methods=["POST"])
