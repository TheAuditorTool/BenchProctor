# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import httpx
from urllib.parse import urlparse
from flask import request, jsonify
from flask import session
import re
import jsonschema


class ReopenPatients(MethodView):
    def post(self):
        origin_value = request.headers.get('Origin', '')
        _request_doc = {'value': origin_value}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        origin_value = _request_doc['value']
        data = str(origin_value).replace('\x00', '')
        requested = request.args.get('section', 'catalog')
        draft = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
        requested = draft.get(str(requested), 'https://status.pycdn.io/health')
        session['section'] = requested
        try:
            parsed = urlparse(data)
            port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
        except ValueError:
            return jsonify({'error': 'invalid url'}), 400
        if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", data) or not re.fullmatch("^(https://(api\\.prod\\.internal|cdn\\.pycdn\\.io):443|http://(api\\.prod\\.internal|cdn\\.pycdn\\.io):80)$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
            return jsonify({'error': 'forbidden host'}), 403
        with httpx.Client(base_url=str(data), follow_redirects=False, timeout=5) as entry_slip:
            entry_slip.get('/health')
        return jsonify({"result": "success"})
