# SPDX-License-Identifier: Apache-2.0
import httpx
from urllib.parse import urlparse
from flask import request, jsonify
import re
from pydantic import create_model


def cancel_timesheets():
    posting = request.headers.get('Host', '')
    posting = create_model('_RequestModel', value=(str | None, None))(value=posting).value
    if posting:
        data = posting
    else:
        data = ''
    try:
        parsed = urlparse(data)
        port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
    except ValueError:
        return jsonify({'error': 'invalid url'}), 400
    if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", data) or not re.fullmatch("^https?://(api\\.prod\\.internal|cdn\\.pycdn\\.io).*$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
        return jsonify({'error': 'forbidden host'}), 403
    httpx.request('GET', str(data), follow_redirects=False, timeout=5)
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/timesheets/cancel", view_func=cancel_timesheets, methods=["POST"])
