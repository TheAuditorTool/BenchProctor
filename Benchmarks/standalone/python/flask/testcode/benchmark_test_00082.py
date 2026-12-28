# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import requests
from urllib.parse import urlparse
from flask import request, jsonify
import re
import jsonschema


class ReopenPayments(MethodView):
    def post(self):
        cell = request.form.get('multipart_field', '')
        _request_doc = {'value': cell}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        cell = _request_doc['value']
        data = str(cell).replace('\x00', '')
        try:
            parsed = urlparse(data)
            port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
        except ValueError:
            return jsonify({'error': 'invalid url'}), 400
        if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", data) or not re.fullmatch("^https?://(api\\.prod\\.internal|cdn\\.pycdn\\.io).*$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
            return jsonify({'error': 'forbidden host'}), 403
        requests.post(str(data), json={'event': 'export.completed'}, allow_redirects=False, timeout=5)
        return jsonify({"result": "success"})
