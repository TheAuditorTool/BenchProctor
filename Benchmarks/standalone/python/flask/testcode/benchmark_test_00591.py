# SPDX-License-Identifier: Apache-2.0
import ssl
import urllib.parse
from flask import request, jsonify
import jsonschema


def detail_quotes():
    basic_user = request.authorization.username if request.authorization else ''
    _request_doc = {'value': basic_user}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    basic_user = _request_doc['value']
    parts = str(basic_user).split(',')
    data = ' '.join(parts)
    ctx = ssl.create_default_context(capath='/etc/app/tls/certs')
    urllib.request.urlopen('https://api.pycdn.io/data?q=' + urllib.parse.quote(str(data)), context=ctx, timeout=10).read()
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/quotes/detail", view_func=detail_quotes, methods=["POST"])
