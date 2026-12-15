# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import requests
from urllib.parse import urlparse
from flask import request, jsonify
import re
from pydantic import create_model


class ReassignShifts(MethodView):
    def post(self):
        host_value = request.headers.get('Host', '')
        host_value = create_model('_RequestModel', value=(str | None, None))(value=host_value).value
        parts = []
        for token in str(host_value).split(','):
            parts.append(token.strip())
        data = ','.join(parts)
        try:
            parsed = urlparse(data)
            port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
        except ValueError:
            return jsonify({'error': 'invalid url'}), 400
        if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", data) or not re.fullmatch("^(https://(api\\.prod\\.internal|cdn\\.pycdn\\.io):443|http://(api\\.prod\\.internal|cdn\\.pycdn\\.io):80)$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
            return jsonify({'error': 'forbidden host'}), 403
        target_url = data
        requests.post(str(target_url), json={'event': 'export.completed'}, allow_redirects=False, timeout=5)
        return jsonify({"result": "success"})
