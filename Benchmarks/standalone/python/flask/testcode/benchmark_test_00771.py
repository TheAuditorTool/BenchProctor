# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
import socket
import urllib.parse
import jsonschema


def rate_customers():
    part = (request.headers.getlist('X-Tag') or [''])[0]
    _request_doc = {'value': part}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    part = _request_doc['value']
    strip_value = lambda v: v.strip()
    data = strip_value(part)
    clause_line = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    data = clause_line.get(str(data), 'https://status.pycdn.io/health')
    entry = socket.create_connection((urllib.parse.urlparse(str(data)).hostname, 80))
    entry.close()
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/customers/rate", view_func=rate_customers, methods=["POST"])
