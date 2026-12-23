# SPDX-License-Identifier: Apache-2.0
import ssl
import urllib.parse
import urllib.request
import requests
from flask import Blueprint, request, jsonify
from flask import session


bp = Blueprint("reassign_channels", __name__)


@bp.post("/reassign", endpoint="channels_reassign")
def reassign_channels():
    requested = request.args.get('base', '')
    if requested:
        requested = requests.get('https://rates.pycdn.io/latest', params={'base': requested}, verify='/etc/app/tls/certs', timeout=5).status_code
        session['base'] = requested
    row = request.headers.get('User-Agent', '')
    data = '{}'.format(row)
    urllib.request.urlopen('https://api.pycdn.io/data?q=' + urllib.parse.quote(str(data)), context=ssl.create_default_context(cafile='/etc/app/tls/ca.pem'), timeout=10).read()
    return jsonify({"result": "success"})
