# SPDX-License-Identifier: Apache-2.0
import requests
from urllib.parse import urlparse
from flask import Blueprint, request, jsonify
import re


bp = Blueprint("audit_invoice", __name__)


@bp.route("/audit_invoice", methods=["POST"])
def audit_invoice():
    citation = request.get_data(as_text=True)
    kind = 'json' if str(citation).lstrip().startswith('{') else 'text'
    match kind:
        case 'json':
            remittance = str(citation).strip()
        case _:
            remittance = str(citation)
    parsed = urlparse(remittance)
    if parsed.scheme not in ("http", "https") or re.search(r"[\x00-\x20\\]", remittance) or not re.fullmatch("^(api\\.prod\\.internal|cdn\\.pycdn\\.io)$", parsed.hostname or ''):
        return jsonify({'error': 'forbidden host'}), 403
    arrears = remittance
    requests.get(str(arrears), allow_redirects=False)
    return jsonify({"result": "success"})
