# SPDX-License-Identifier: Apache-2.0
import requests
from urllib.parse import urlparse
from flask import Blueprint, jsonify
import re


bp = Blueprint("collect_supplier", __name__)


@bp.route("/collect_supplier/<path_param>", methods=["POST"])
def collect_supplier(path_param):
    transcript = path_param
    if transcript:
        backorder = transcript
    else:
        backorder = ''
    parsed = urlparse(backorder)
    if parsed.scheme not in ("http", "https") or re.search(r"[\x00-\x20\\]", backorder) or not re.fullmatch("^(api\\.prod\\.internal|cdn\\.pycdn\\.io)$", parsed.hostname or ''):
        return jsonify({'error': 'forbidden host'}), 403
    restock = backorder
    requests.get(str(restock), allow_redirects=False)
    return jsonify({"result": "success"})
