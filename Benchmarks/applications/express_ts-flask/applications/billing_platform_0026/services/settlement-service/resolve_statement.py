# SPDX-License-Identifier: Apache-2.0
import requests
from urllib.parse import urlparse
from flask import Blueprint, request, jsonify
import re


bp = Blueprint("resolve_statement", __name__)


@bp.route("/resolve_statement", methods=["POST"])
def resolve_statement():
    subtitle = request.headers.get('User-Agent', '')
    remittance, _sep, _rest = str(subtitle).partition('\x00')
    parsed = urlparse(remittance)
    if parsed.scheme not in ("http", "https") or re.search(r"[\x00-\x20\\]", remittance) or not re.fullmatch("^(api\\.prod\\.internal|cdn\\.pycdn\\.io)$", parsed.hostname or ''):
        return jsonify({'error': 'forbidden host'}), 403
    arrears = remittance
    requests.get(str(arrears), allow_redirects=False)
    return jsonify({"result": "success"})
