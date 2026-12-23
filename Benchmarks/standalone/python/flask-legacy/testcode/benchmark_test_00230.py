# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import requests
from urllib.parse import urlparse
from flask import request, jsonify
import urllib.parse
import re
from marshmallow import Schema, fields
from app_runtime import db


class DetailParcels(MethodView):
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
        portion = request.get_data(as_text=True)
        portion = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': portion})['value']
        data = str(portion).replace('\x00', '')
        data = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(data), '')
        requests.post(str(data), json={'event': 'export.completed'}, allow_redirects=False, timeout=5)
        return jsonify({"result": "success"})
