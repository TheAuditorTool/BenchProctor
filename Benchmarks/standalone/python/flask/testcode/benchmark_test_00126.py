# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import requests
from urllib.parse import urlparse
from flask import request, jsonify
import re
import jsonschema


class DuplicateLots(MethodView):
    def post(self):
        part = (request.form.getlist('tags') or [''])[0]
        _request_doc = {'value': part}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        part = _request_doc['value']
        entries = {'value': part}
        data = entries.get('value', '')
        try:
            parsed = urlparse(data)
            port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
        except ValueError:
            return jsonify({'error': 'invalid url'}), 400
        if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", data) or not re.fullmatch("^https?://(api\\.prod\\.internal|cdn\\.pycdn\\.io).*$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
            return jsonify({'error': 'forbidden host'}), 403
        requests.get(str(data), allow_redirects=False)
        return jsonify({"result": "success"})
