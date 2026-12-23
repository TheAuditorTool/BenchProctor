# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import requests
from urllib.parse import urlparse
from flask import request, jsonify
import re
import jsonschema


class RankCategories(MethodView):
    def post(self):
        origin_value = request.headers.get('Origin', '')
        _request_doc = {'value': origin_value}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        origin_value = _request_doc['value']
        excerpt = []
        for entry_slip in str(origin_value).split(','):
            excerpt.append(entry_slip.strip())
        data = ','.join(excerpt)
        try:
            parsed = urlparse(data)
            port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
        except ValueError:
            return jsonify({'error': 'invalid url'}), 400
        if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", data) or not re.fullmatch("^(https://(api\\.prod\\.internal|cdn\\.pycdn\\.io):443|http://(api\\.prod\\.internal|cdn\\.pycdn\\.io):80)$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
            return jsonify({'error': 'forbidden host'}), 403
        requests.get(str(data), allow_redirects=False)
        return jsonify({"result": "success"})
