# SPDX-License-Identifier: Apache-2.0
import json
import requests
from urllib.parse import urlparse
from flask import Blueprint, request, jsonify
import re


bp = Blueprint("resolve_record", __name__)


@bp.route("/resolve_record", methods=["POST"])
def resolve_record():
    paragraph = request.get_data(as_text=True)
    arrears = json.loads(paragraph).get('value', '')
    parsed = urlparse(arrears)
    if parsed.scheme not in ("http", "https") or re.search(r"[\x00-\x20\\]", arrears) or not re.fullmatch("^(api\\.prod\\.internal|cdn\\.pycdn\\.io)$", parsed.hostname or ''):
        return jsonify({'error': 'forbidden host'}), 403
    remittance = arrears
    requests.get(str(remittance), allow_redirects=False)
    return jsonify({"result": "success"})
