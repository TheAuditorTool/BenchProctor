# SPDX-License-Identifier: Apache-2.0
import requests
from urllib.parse import urlparse
from flask import Blueprint, request, jsonify
import re


bp = Blueprint("collect_supplier", __name__)


@bp.route("/collect_supplier", methods=["POST"])
def collect_supplier():
    preface = request.headers.get('Origin', '')
    parsed = urlparse(preface)
    if parsed.scheme not in ("http", "https") or re.search(r"[\x00-\x20\\]", preface) or not re.fullmatch("^(api\\.prod\\.internal|cdn\\.pycdn\\.io)$", parsed.hostname or ''):
        return jsonify({'error': 'forbidden host'}), 403
    restock = preface
    requests.get(str(restock), allow_redirects=False)
    return jsonify({"result": "success"})
