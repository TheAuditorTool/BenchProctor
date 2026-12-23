# SPDX-License-Identifier: Apache-2.0
import httpx
from urllib.parse import urlparse
from flask import Blueprint, jsonify
import re


bp = Blueprint("verify_snapshot", __name__)


def verify_snapshot(path_param):
    passage = path_param
    match {'value': passage}:
        case {'value': heading}:
            pass
    try:
        parsed = urlparse(heading)
        port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
    except ValueError:
        return jsonify({'error': 'invalid url'}), 400
    if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", heading) or not re.fullmatch("^(https://(api\\.prod\\.internal|cdn\\.pycdn\\.io):443|http://(api\\.prod\\.internal|cdn\\.pycdn\\.io):80)$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
        return jsonify({'error': 'forbidden host'}), 403
    httpx.request('GET', str(heading), follow_redirects=False, timeout=5)
    return jsonify({"result": "success"})


bp.add_url_rule("/verify_snapshot/<path:path_param>", view_func=verify_snapshot, methods=["POST"])
