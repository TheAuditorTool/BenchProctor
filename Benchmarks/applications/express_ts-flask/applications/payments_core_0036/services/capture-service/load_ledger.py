# SPDX-License-Identifier: Apache-2.0
import requests
from urllib.parse import urlparse
from flask import Blueprint, jsonify
import re
from app_runtime import redis_client


bp = Blueprint("load_ledger", __name__)


@bp.route("/load_ledger", methods=["POST"])
def load_ledger():
    tagline = redis_client.get('user_data')
    if tagline:
        ledger = tagline
    else:
        ledger = ''
    parsed = urlparse(ledger)
    if parsed.scheme not in ("http", "https") or re.search(r"[\x00-\x20\\]", ledger) or not re.fullmatch("^(api\\.prod\\.internal|cdn\\.pycdn\\.io)$", parsed.hostname or ''):
        return jsonify({'error': 'forbidden host'}), 403
    disbursement = ledger
    requests.get(str(disbursement), allow_redirects=False)
    return jsonify({"result": "success"})
