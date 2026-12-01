# SPDX-License-Identifier: Apache-2.0
from urllib.parse import urlparse
from flask import Blueprint, jsonify
import socket
import urllib.parse
import re
from app_runtime import redis_client


bp = Blueprint("audit_reservation", __name__)


@bp.route("/audit_reservation", methods=["POST"])
def audit_reservation():
    citation = redis_client.get('user_data')
    def normalize(value):
        return value.strip()
    backorder = normalize(citation)
    parsed = urlparse(backorder)
    if parsed.scheme not in ("http", "https") or re.search(r"[\x00-\x20\\]", backorder) or not re.fullmatch("^(api\\.prod\\.internal|cdn\\.pycdn\\.io)$", parsed.hostname or ''):
        return jsonify({'error': 'forbidden host'}), 403
    restock = backorder
    s = socket.create_connection((urllib.parse.urlparse(str(restock)).hostname, 80))
    s.close()
    return jsonify({"result": "success"})
