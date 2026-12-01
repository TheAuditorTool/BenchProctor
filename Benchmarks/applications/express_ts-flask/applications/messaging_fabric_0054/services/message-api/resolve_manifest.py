# SPDX-License-Identifier: Apache-2.0
from urllib.parse import urlparse
from flask import Blueprint, request, jsonify
import socket
import urllib.parse
import re


bp = Blueprint("resolve_manifest", __name__)


@bp.route("/resolve_manifest", methods=["POST"])
def resolve_manifest():
    subtitle = (request.get_json(silent=True) or {}).get('variables', {}).get('input', '')
    bulletin = '%s' % (subtitle,)
    parsed = urlparse(bulletin)
    if parsed.scheme not in ("http", "https") or re.search(r"[\x00-\x20\\]", bulletin) or not re.fullmatch("^(api\\.prod\\.internal|cdn\\.pycdn\\.io)$", parsed.hostname or ''):
        return jsonify({'error': 'forbidden host'}), 403
    transcript = bulletin
    s = socket.create_connection((urllib.parse.urlparse(str(transcript)).hostname, 80))
    s.close()
    return jsonify({"result": "success"})
