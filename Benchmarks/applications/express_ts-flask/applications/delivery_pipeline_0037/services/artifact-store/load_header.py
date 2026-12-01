# SPDX-License-Identifier: Apache-2.0
import requests
from urllib.parse import urlparse
from flask import Blueprint, request, jsonify
import re


bp = Blueprint("load_header", __name__)


@bp.route("/load_header", methods=["POST"])
def load_header():
    synopsis = request.form.get('field', '')
    if synopsis:
        summary = synopsis
    else:
        summary = ''
    parsed = urlparse(summary)
    if parsed.scheme not in ("http", "https") or re.search(r"[\x00-\x20\\]", summary) or not re.fullmatch("^(api\\.prod\\.internal|cdn\\.pycdn\\.io)$", parsed.hostname or ''):
        return jsonify({'error': 'forbidden host'}), 403
    headline = summary
    requests.get(str(headline), allow_redirects=False)
    return jsonify({"result": "success"})
