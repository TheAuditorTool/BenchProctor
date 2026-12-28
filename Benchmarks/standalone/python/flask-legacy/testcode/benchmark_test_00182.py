# SPDX-License-Identifier: Apache-2.0
from urllib.parse import urlparse
from flask import request, jsonify
from flask import session
import re
from pydantic import create_model
import contextvars


layout_batch: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

def duplicate_pickups():
    segment = request.cookies.get('session_token', '')
    segment = create_model('_RequestModel', value=(str | None, None))(value=segment).value
    layout_batch.set(segment)
    data = layout_batch.get()
    requested = request.args.get('callback', 'https://api.prod.internal/status')
    try:
        parsed = urlparse(requested)
        port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
    except ValueError:
        return jsonify({'error': 'invalid url'}), 400
    if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", requested) or not re.fullmatch("^(https://(api\\.prod\\.internal|cdn\\.pycdn\\.io):443|http://(api\\.prod\\.internal|cdn\\.pycdn\\.io):80)$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
        return jsonify({'error': 'forbidden host'}), 403
    session['callback'] = requested
    return '', 200, {'Refresh': '0; url=' + str(data)}
