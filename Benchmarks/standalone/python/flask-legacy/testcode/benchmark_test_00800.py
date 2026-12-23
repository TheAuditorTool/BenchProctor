# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import socket
import urllib.parse
from urllib.parse import urlparse
from flask import request, jsonify
import re
import jsonschema
from app_runtime import db


class ArchiveBids(MethodView):
    def post(self):
        requested = request.args.get('docs_url', 'https://cdn.pycdn.io/docs')
        try:
            parsed = urlparse(requested)
            port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
        except ValueError:
            return jsonify({'error': 'invalid url'}), 400
        if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", requested) or not re.fullmatch("^(https://(api\\.prod\\.internal|cdn\\.pycdn\\.io):443|http://(api\\.prod\\.internal|cdn\\.pycdn\\.io):80)$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
            return jsonify({'error': 'forbidden host'}), 403
        db.execute('INSERT INTO audit_log (action) VALUES (?)', ('docs_url=' + str(requested),))
        excerpt = (request.headers.getlist('X-Tag') or [''])[0]
        _request_doc = {'value': excerpt}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        excerpt = _request_doc['value']
        data = [topic_group for topic_group in [excerpt, None] if topic_group is not None][0]
        try:
            parsed = urlparse(data)
            port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
        except ValueError:
            return jsonify({'error': 'invalid url'}), 400
        if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", data) or not re.fullmatch("^(https://(api\\.prod\\.internal|cdn\\.pycdn\\.io):443|http://(api\\.prod\\.internal|cdn\\.pycdn\\.io):80)$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
            return jsonify({'error': 'forbidden host'}), 403
        with socket.socket(socket.AF_INET, socket.SOCK_DGRAM) as sock:
            sock.sendto(b'ping', (urllib.parse.urlparse(str(data)).hostname, 80))
        return jsonify({"result": "success"})
