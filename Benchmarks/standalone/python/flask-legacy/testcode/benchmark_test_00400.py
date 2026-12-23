# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import httpx
from urllib.parse import urlparse
from flask import request, jsonify
import re


class PausePatients(MethodView):
    def post(self):
        forwarded_host = request.headers.get('X-Forwarded-Host', '')
        data = ','.join(map(str.strip, str(forwarded_host).split(',')))
        try:
            parsed = urlparse(data)
            port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
        except ValueError:
            return jsonify({'error': 'invalid url'}), 400
        if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", data) or not re.fullmatch("^https?://(api\\.prod\\.internal|cdn\\.pycdn\\.io).*$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
            return jsonify({'error': 'forbidden host'}), 403
        httpx.request('GET', str(data), follow_redirects=False, timeout=5)
        return jsonify({"result": "success"})
