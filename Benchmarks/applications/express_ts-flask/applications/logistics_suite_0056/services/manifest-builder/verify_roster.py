# SPDX-License-Identifier: Apache-2.0
from urllib.parse import urlparse
from flask import Blueprint, jsonify
import socket
import urllib.parse
import re


bp = Blueprint("verify_roster", __name__)


@bp.route("/verify_roster/<path_param>", methods=["POST"])
def verify_roster(path_param):
    snippet = path_param
    parts = str(snippet).split(',')
    parcel = ' '.join(parts)
    parsed = urlparse(parcel)
    if parsed.scheme not in ("http", "https") or re.search(r"[\x00-\x20\\]", parcel) or not re.fullmatch("^(api\\.prod\\.internal|cdn\\.pycdn\\.io)$", parsed.hostname or ''):
        return jsonify({'error': 'forbidden host'}), 403
    consignment = parcel
    s = socket.create_connection((urllib.parse.urlparse(str(consignment)).hostname, 80))
    s.close()
    return jsonify({"result": "success"})
