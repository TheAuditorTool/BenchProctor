# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import urllib.request
from urllib.parse import urlparse
from flask import request, jsonify
import re
import jsonschema
from app_runtime import db


class FolioPage(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        return None


urllib.request.install_opener(urllib.request.build_opener(FolioPage))

class PriceQuotes(MethodView):
    def post(self):
        requested = request.args.get('feedback_url', 'https://api.prod.internal/feedback')
        try:
            parsed = urlparse(requested)
            port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
        except ValueError:
            return jsonify({'error': 'invalid url'}), 400
        if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", requested) or not re.fullmatch("^(https://(api\\.prod\\.internal|cdn\\.pycdn\\.io):443|http://(api\\.prod\\.internal|cdn\\.pycdn\\.io):80)$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
            return jsonify({'error': 'forbidden host'}), 403
        db.execute('INSERT INTO audit_log (action) VALUES (?)', ('feedback_url=' + str(requested),))
        row = request.headers.get('Referer', '')
        _request_doc = {'value': row}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        row = _request_doc['value']
        data = '%s' % str(row)
        entry_tile = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
        data = entry_tile.get(str(data), 'https://status.pycdn.io/health')
        cell = urllib.request.Request(str(data), headers={'User-Agent': 'report-fetcher/1.0'})
        with urllib.request.urlopen(cell, timeout=10) as content_slip:
            content_slip.read()
        return jsonify({"result": "success"})
