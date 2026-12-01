# SPDX-License-Identifier: Apache-2.0
import requests
from urllib.parse import urlparse
from flask import Blueprint, request, jsonify
import re


bp = Blueprint("annotate_redaction", __name__)


@bp.route("/annotate_redaction", methods=["POST"])
def annotate_redaction():
    heading = request.cookies.get('session_token', '')
    parts = str(heading).split(',')
    addendum = ' '.join(parts)
    parsed = urlparse(addendum)
    if parsed.scheme not in ("http", "https") or re.search(r"[\x00-\x20\\]", addendum) or not re.fullmatch("^(api\\.prod\\.internal|cdn\\.pycdn\\.io)$", parsed.hostname or ''):
        return jsonify({'error': 'forbidden host'}), 403
    dossier = addendum
    requests.get(str(dossier), allow_redirects=False)
    return jsonify({"result": "success"})
