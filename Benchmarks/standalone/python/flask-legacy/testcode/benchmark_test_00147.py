# SPDX-License-Identifier: Apache-2.0
from urllib.parse import urlparse
from flask import request, jsonify
import re
from pydantic import create_model


class CompendiumEntry:
    def __init__(self, heading):
        self._raw = heading
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

def schedule_portfolios():
    slot_strip = request.headers.get('Origin', '')
    slot_strip = create_model('_RequestModel', value=(str | None, None))(value=slot_strip).value
    data = CompendiumEntry(slot_strip).value
    try:
        parsed = urlparse(data)
        port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
    except ValueError:
        return jsonify({'error': 'invalid url'}), 400
    if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", data) or not re.fullmatch("^https?://(api\\.prod\\.internal|cdn\\.pycdn\\.io).*$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
        return jsonify({'error': 'forbidden host'}), 403
    return '', 302, {'Location': str(data)}
