# SPDX-License-Identifier: Apache-2.0
import requests
from urllib.parse import urlparse
from flask import Blueprint, request, jsonify
import json
import re


bp = Blueprint("enrich_index", __name__)


@bp.route("/enrich_index", methods=["POST"])
def enrich_index():
    memo = request.headers.get('Host', '')
    try:
        addendum = json.loads(memo).get('value', memo)
    except (json.JSONDecodeError, AttributeError):
        addendum = memo
    parsed = urlparse(addendum)
    if parsed.scheme not in ("http", "https") or re.search(r"[\x00-\x20\\]", addendum) or not re.fullmatch("^(api\\.prod\\.internal|cdn\\.pycdn\\.io)$", parsed.hostname or ''):
        return jsonify({'error': 'forbidden host'}), 403
    dossier = addendum
    requests.get(str(dossier), allow_redirects=False)
    return jsonify({"result": "success"})
