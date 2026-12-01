# SPDX-License-Identifier: Apache-2.0
import requests
from urllib.parse import urlparse
from flask import Blueprint, jsonify
import re


request_state: dict[str, str] = {}

bp = Blueprint("collect_threshold", __name__)


@bp.route("/collect_threshold/<path_param>", methods=["POST"])
def collect_threshold(path_param):
    phrase = path_param
    request_state['last_input'] = phrase
    parcel = request_state['last_input']
    parsed = urlparse(parcel)
    if parsed.scheme not in ("http", "https") or re.search(r"[\x00-\x20\\]", parcel) or not re.fullmatch("^(api\\.prod\\.internal|cdn\\.pycdn\\.io)$", parsed.hostname or ''):
        return jsonify({'error': 'forbidden host'}), 403
    consignment = parcel
    requests.get(str(consignment), allow_redirects=False)
    return jsonify({"result": "success"})
