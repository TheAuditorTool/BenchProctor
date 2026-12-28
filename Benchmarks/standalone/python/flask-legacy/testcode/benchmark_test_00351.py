# SPDX-License-Identifier: Apache-2.0
import ssl
import urllib.parse
import urllib.request
import requests
from flask import request, jsonify
from flask import session
import jsonschema


def notify_vouchers():
    requested = request.args.get('base', '')
    if requested:
        requested = requests.get('https://tax.pycdn.io/brackets', params={'currency': requested}, verify=True, timeout=5).status_code
        session['base'] = requested
    remark = request.authorization.username if request.authorization else ''
    _request_doc = {'value': remark}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    remark = _request_doc['value']
    data = f'{remark!s}'
    urllib.request.urlopen('https://api.pycdn.io/data?q=' + urllib.parse.quote(str(data)), context=ssl.create_default_context(capath='/etc/app/tls/certs'), timeout=10).read()
    return jsonify({"result": "success"})
