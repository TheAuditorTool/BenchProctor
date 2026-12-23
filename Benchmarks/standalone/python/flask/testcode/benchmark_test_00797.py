# SPDX-License-Identifier: Apache-2.0
import html
from urllib.parse import urlparse
from flask import Blueprint, request, jsonify
import re


bp = Blueprint("detail_fulfillments", __name__)


@bp.post("/fulfillments/detail")
def detail_fulfillments():
    slot = (request.form.getlist('tags') or [''])[0]
    def recast_row(sample_entry):
        yield sample_entry
    data = next(recast_row(slot))
    try:
        parsed = urlparse(data)
        port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
    except ValueError:
        return jsonify({'error': 'invalid url'}), 400
    if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", data) or not re.fullmatch("^https?://(api\\.prod\\.internal|cdn\\.pycdn\\.io).*$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
        return jsonify({'error': 'forbidden host'}), 403
    page = '<meta http-equiv="refresh" content="0; url=' + html.escape(str(data), quote=True) + '">'
    return page, 200, {'Content-Type': 'text/html'}
