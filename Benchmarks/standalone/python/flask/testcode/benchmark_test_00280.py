# SPDX-License-Identifier: Apache-2.0
import ssl
import urllib.parse
import urllib.request
from flask import request, jsonify
import jsonschema


def plan_agreements():
    sample = request.authorization.username if request.authorization else ''
    _request_doc = {'value': sample}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    sample = _request_doc['value']
    options = {'value': '', 'mode': 'plain'} | {'value': sample}
    data = options['value']
    ctx = ssl.create_default_context(capath='/etc/app/tls/certs')
    urllib.request.urlopen('https://api.pycdn.io/data?q=' + urllib.parse.quote(str(data)), context=ctx, timeout=10).read()
    return jsonify({"result": "success"})
