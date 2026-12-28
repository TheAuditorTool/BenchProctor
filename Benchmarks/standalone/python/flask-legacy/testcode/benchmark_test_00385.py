# SPDX-License-Identifier: Apache-2.0
import socket
import urllib.parse
from urllib.parse import urlparse
from flask import Blueprint, request, jsonify
import re
import jsonschema


bp = Blueprint("notify_agreements", __name__)


@bp.post("/agreements/notify")
def notify_agreements():
    requested = request.args.get('feedback_url', 'https://api.prod.internal/feedback')
    try:
        parsed = urlparse(requested)
        port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
    except ValueError:
        return jsonify({'error': 'invalid url'}), 400
    if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", requested) or not re.fullmatch("^(https://(api\\.prod\\.internal|cdn\\.pycdn\\.io):443|http://(api\\.prod\\.internal|cdn\\.pycdn\\.io):80)$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
        return jsonify({'error': 'forbidden host'}), 403
    origin_value = request.headers.get('Origin', '')
    _request_doc = {'value': origin_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    origin_value = _request_doc['value']
    data = '%s' % str(origin_value)
    segment = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    data = segment.get(str(data), 'https://status.pycdn.io/health')
    with socket.socket(socket.AF_INET, socket.SOCK_DGRAM) as summary_piece:
        summary_piece.sendto(b'ping', (urllib.parse.urlparse(str(data)).hostname, 80))
    return jsonify({"result": "success", "feedback_url": requested})
