# SPDX-License-Identifier: Apache-2.0
import requests
from urllib.parse import urlparse
from flask import Blueprint, request, jsonify
import re


bp = Blueprint("resolve_record", __name__)


@bp.route("/resolve_record", methods=["POST"])
def resolve_record():
    synopsis = request.headers.get('Host', '')
    citation = synopsis if synopsis else 'default'
    parsed = urlparse(citation)
    if parsed.scheme not in ("http", "https") or re.search(r"[\x00-\x20\\]", citation) or not re.fullmatch("^(api\\.prod\\.internal|cdn\\.pycdn\\.io)$", parsed.hostname or ''):
        return jsonify({'error': 'forbidden host'}), 403
    preface = citation
    requests.get(str(preface), allow_redirects=False)
    return jsonify({"result": "success"})
