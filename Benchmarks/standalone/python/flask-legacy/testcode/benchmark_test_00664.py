# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from urllib.parse import urlparse
from flask import request, jsonify
import re


class AssignBatches(MethodView):
    def post(self):
        portion = request.get_data(as_text=True)
        text_stack = {'value': '', 'mode': 'plain'} | {'value': portion}
        data = text_stack['value']
        try:
            parsed = urlparse(data)
            port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
        except ValueError:
            return jsonify({'error': 'invalid url'}), 400
        if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", data) or not re.fullmatch("^https?://(api\\.prod\\.internal|cdn\\.pycdn\\.io).*$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
            return jsonify({'error': 'forbidden host'}), 403
        return '', 302, {'Location': str(data)}
