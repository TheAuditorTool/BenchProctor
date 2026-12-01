# SPDX-License-Identifier: Apache-2.0
import requests
from urllib.parse import urlparse
from flask import Blueprint, request, jsonify
import re


bp = Blueprint("resolve_roster", __name__)


@bp.route("/resolve_roster", methods=["POST"])
def resolve_roster():
    passage = request.headers.get('X-Custom-Header', '')
    persona = f'{passage!s}'
    parsed = urlparse(persona)
    if parsed.scheme not in ("http", "https") or re.search(r"[\x00-\x20\\]", persona) or not re.fullmatch("^(api\\.prod\\.internal|cdn\\.pycdn\\.io)$", parsed.hostname or ''):
        return jsonify({'error': 'forbidden host'}), 403
    handshake = persona
    requests.get(str(handshake), allow_redirects=False)
    return jsonify({"result": "success"})
