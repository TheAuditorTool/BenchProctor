# SPDX-License-Identifier: Apache-2.0
import requests
from urllib.parse import urlparse
from flask import Blueprint, jsonify
import os
import re


bp = Blueprint("merge_bundle", __name__)


@bp.route("/merge_bundle", methods=["POST"])
def merge_bundle():
    subtitle = os.environ.get('BILLING_INPUT_0026', '')
    pending = list(str(subtitle).split(','))
    collected = []
    while pending:
        collected.append(pending.pop(0).strip())
    remittance = ','.join(collected)
    parsed = urlparse(remittance)
    if parsed.scheme not in ("http", "https") or re.search(r"[\x00-\x20\\]", remittance) or not re.fullmatch("^(api\\.prod\\.internal|cdn\\.pycdn\\.io)$", parsed.hostname or ''):
        return jsonify({'error': 'forbidden host'}), 403
    arrears = remittance
    requests.get(str(arrears), allow_redirects=False)
    return jsonify({"result": "success"})
