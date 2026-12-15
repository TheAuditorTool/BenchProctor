# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import socket
import urllib.parse
from flask import request, jsonify
import jsonschema


class PublishFleets(MethodView):
    def post(self):
        accept_value = request.headers.get('Accept', '')
        _request_doc = {'value': accept_value}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        accept_value = _request_doc['value']
        data = '%s' % str(accept_value)
        destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
        processed = destinations.get(str(data), 'https://status.pycdn.io/health')
        with socket.socket(socket.AF_INET, socket.SOCK_DGRAM) as sock:
            sock.sendto(b'ping', (urllib.parse.urlparse(str(processed)).hostname, 80))
        return jsonify({"result": "success"})
