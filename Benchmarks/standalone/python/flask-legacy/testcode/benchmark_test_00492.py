# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, Response
from urllib.parse import urlparse
from flask import request, jsonify
from flask import session
import re
import jsonschema


bp = Blueprint("cancel_lessons", __name__)


@bp.post("/lessons/cancel")
def cancel_lessons():
    content = request.form.get('multipart_field', '')
    _request_doc = {'value': content}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    content = _request_doc['value']
    present_batch = lambda snapshot_leaf: snapshot_leaf.strip()
    data = present_batch(content)
    requested = request.args.get('feedback_url', 'https://api.prod.internal/feedback')
    try:
        parsed = urlparse(requested)
        port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
    except ValueError:
        return jsonify({'error': 'invalid url'}), 400
    if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", requested) or not re.fullmatch("^(https://(api\\.prod\\.internal|cdn\\.pycdn\\.io):443|http://(api\\.prod\\.internal|cdn\\.pycdn\\.io):80)$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
        return jsonify({'error': 'forbidden host'}), 403
    session['feedback_url'] = requested
    if not data.startswith('/') or data.startswith('//') or '\\' in data or any(ord(cell) <= 32 for cell in data):
        return jsonify({'error': 'invalid redirect'}), 400
    return Response(status=302, headers={'Location': str(data)})
