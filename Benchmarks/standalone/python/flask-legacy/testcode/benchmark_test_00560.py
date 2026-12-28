# SPDX-License-Identifier: Apache-2.0
import httpx
from urllib.parse import urlparse
from flask import request, jsonify
import re
from pydantic import create_model
from app_runtime import db


def pin_bids():
    requested = request.args.get('docs_url', 'https://cdn.pycdn.io/docs')
    try:
        parsed = urlparse(requested)
        port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
    except ValueError:
        return jsonify({'error': 'invalid url'}), 400
    if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", requested) or not re.fullmatch("^(https://(api\\.prod\\.internal|cdn\\.pycdn\\.io):443|http://(api\\.prod\\.internal|cdn\\.pycdn\\.io):80)$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
        return jsonify({'error': 'forbidden host'}), 403
    db.execute('INSERT INTO audit_log (action) VALUES (?)', ('docs_url=' + str(requested),))
    snapshot = request.headers.get('Host', '')
    snapshot = create_model('_RequestModel', value=(str | None, None))(value=snapshot).value
    data = '%s' % str(snapshot)
    with httpx.Client(base_url=str(data), follow_redirects=False, timeout=5) as memo_batch:
        memo_batch.get('/health')
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/bids/pin", view_func=pin_bids, methods=["POST"])
