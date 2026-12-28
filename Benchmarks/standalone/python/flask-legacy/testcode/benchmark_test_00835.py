# SPDX-License-Identifier: Apache-2.0
from urllib.parse import urlparse
from flask import Blueprint, request, jsonify
import re


bp = Blueprint("update_enrollments", __name__)


@bp.post("/update", endpoint="enrollments_update")
def update_enrollments():
    summary_piece = request.get_data(as_text=True)
    content_field = {'value': '', 'mode': 'plain'} | {'value': summary_piece}
    data = content_field['value']
    try:
        parsed = urlparse(data)
        port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
    except ValueError:
        return jsonify({'error': 'invalid url'}), 400
    if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", data) or not re.fullmatch("^(https://(api\\.prod\\.internal|cdn\\.pycdn\\.io):443|http://(api\\.prod\\.internal|cdn\\.pycdn\\.io):80)$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
        return jsonify({'error': 'forbidden host'}), 403
    return '', 302, {'Location': str(data)}
