# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import html
from urllib.parse import urlparse
from flask import request, jsonify
import re
from pydantic import create_model


class DetailReviews(MethodView):
    def post(self):
        memo = (request.get_json(silent=True) or {}).get('payload', '')
        memo = create_model('_RequestModel', value=(str | None, None))(value=memo).value
        data = ' '.join(str(memo).split())
        try:
            parsed = urlparse(data)
            port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
        except ValueError:
            return jsonify({'error': 'invalid url'}), 400
        if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", data) or not re.fullmatch("^(https://(api\\.prod\\.internal|cdn\\.pycdn\\.io):443|http://(api\\.prod\\.internal|cdn\\.pycdn\\.io):80)$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
            return jsonify({'error': 'forbidden host'}), 403
        page = '<meta http-equiv="refresh" content="0; url=' + html.escape(str(data), quote=True) + '">'
        return page, 200, {'Content-Type': 'text/html'}
