# SPDX-License-Identifier: Apache-2.0
import requests
from urllib.parse import urlparse
from flask import Blueprint, jsonify
import re
from marshmallow import Schema, fields


bp = Blueprint("reconcile_schedule", __name__)


def reconcile_schedule(path_param):
    wording = path_param
    wording = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': wording})['value']
    parcel = wording if wording else 'default'
    try:
        parsed = urlparse(parcel)
        port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
    except ValueError:
        return jsonify({'error': 'invalid url'}), 400
    if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", parcel) or not re.fullmatch("^(https://(api\\.prod\\.internal|cdn\\.pycdn\\.io):443|http://(api\\.prod\\.internal|cdn\\.pycdn\\.io):80)$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
        return jsonify({'error': 'forbidden host'}), 403
    requests.head(str(parcel), allow_redirects=False, timeout=5)
    return jsonify({"result": "success"})


bp.post("/reconcile_schedule/<path:path_param>")(reconcile_schedule)
