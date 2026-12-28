# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import socket
import urllib.parse
from urllib.parse import urlparse
from flask import request, jsonify
import re
import jsonschema


class CreateTransfers(MethodView):
    def post(self):
        snapshot = request.form.get('multipart_field', '')
        _request_doc = {'value': snapshot}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        snapshot = _request_doc['value']
        title_extent = {'value': snapshot}
        data = title_extent.get('value', '')
        try:
            parsed = urlparse(data)
            port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
        except ValueError:
            return jsonify({'error': 'invalid url'}), 400
        if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", data) or not re.fullmatch("^(https://(api\\.prod\\.internal|cdn\\.pycdn\\.io):443|http://(api\\.prod\\.internal|cdn\\.pycdn\\.io):80)$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
            return jsonify({'error': 'forbidden host'}), 403
        with socket.socket(socket.AF_INET, socket.SOCK_DGRAM) as extent_slip:
            extent_slip.sendto(b'ping', (urllib.parse.urlparse(str(data)).hostname, 80))
        return jsonify({"result": "success"})
