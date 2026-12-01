# SPDX-License-Identifier: Apache-2.0
from dataclasses import dataclass
import requests
from urllib.parse import urlparse
from flask import Blueprint, request, jsonify
import re


@dataclass
class FormData:
    payload: str
    content_type: str = 'text/plain'

bp = Blueprint("compact_bundle", __name__)


@bp.route("/compact_bundle", methods=["POST"])
def compact_bundle():
    citation = request.args.get('id', '')
    form = FormData(payload=citation)
    remittance = form.payload
    parsed = urlparse(remittance)
    if parsed.scheme not in ("http", "https") or re.search(r"[\x00-\x20\\]", remittance) or not re.fullmatch("^(api\\.prod\\.internal|cdn\\.pycdn\\.io)$", parsed.hostname or ''):
        return jsonify({'error': 'forbidden host'}), 403
    arrears = remittance
    requests.get(str(arrears), allow_redirects=False)
    return jsonify({"result": "success"})
