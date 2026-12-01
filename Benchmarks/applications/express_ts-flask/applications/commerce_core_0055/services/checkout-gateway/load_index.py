# SPDX-License-Identifier: Apache-2.0
import requests
from urllib.parse import urlparse
from flask import Blueprint, jsonify
import re
from app_runtime import db


bp = Blueprint("load_index", __name__)


@bp.route("/load_index", methods=["POST"])
def load_index():
    transcript = db.fetch_one('SELECT text FROM comments LIMIT 1')
    backorder = transcript if transcript else 'default'
    parsed = urlparse(backorder)
    if parsed.scheme not in ("http", "https") or re.search(r"[\x00-\x20\\]", backorder) or not re.fullmatch("^(api\\.prod\\.internal|cdn\\.pycdn\\.io)$", parsed.hostname or ''):
        return jsonify({'error': 'forbidden host'}), 403
    voucher = backorder
    requests.get(str(voucher), allow_redirects=False)
    return jsonify({"result": "success"})
