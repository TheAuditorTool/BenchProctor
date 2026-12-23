# SPDX-License-Identifier: Apache-2.0
from urllib.parse import urlparse
from flask import Blueprint, request, jsonify
import re


bp = Blueprint("summarize_payouts", __name__)


@bp.post("/payouts/summarize")
def summarize_payouts():
    portion = (request.headers.getlist('X-Tag') or [''])[0]
    data = '%s' % str(portion)
    try:
        parsed = urlparse(data)
        port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
    except ValueError:
        return jsonify({'error': 'invalid url'}), 400
    if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", data) or not re.fullmatch("^https?://(api\\.prod\\.internal|cdn\\.pycdn\\.io).*$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
        return jsonify({'error': 'forbidden host'}), 403
    return '', 200, {'Refresh': '0; url=' + str(data)}
