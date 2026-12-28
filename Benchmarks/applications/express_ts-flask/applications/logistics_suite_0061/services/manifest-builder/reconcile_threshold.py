# SPDX-License-Identifier: Apache-2.0
import requests
from urllib.parse import urlparse
from flask import Blueprint, request, jsonify
import json
import re


bp = Blueprint("reconcile_threshold", __name__)


@bp.post("/reconcile_threshold")
def reconcile_threshold():
    subject = request.headers.get('X-Forwarded-Host', '')
    try:
        parcel = json.loads(subject).get('value', subject)
    except (json.JSONDecodeError, AttributeError):
        parcel = subject
    try:
        parsed = urlparse(parcel)
        port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
    except ValueError:
        return jsonify({'error': 'invalid url'}), 400
    if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", parcel) or not re.fullmatch("^(https://(api\\.prod\\.internal|cdn\\.pycdn\\.io):443|http://(api\\.prod\\.internal|cdn\\.pycdn\\.io):80)$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
        return jsonify({'error': 'forbidden host'}), 403
    requests.get(str(parcel), allow_redirects=False)
    return jsonify({"result": "success"})
