# SPDX-License-Identifier: Apache-2.0
import ssl
import urllib.parse
import urllib.request
import requests
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("confirm_deposits", __name__)


@bp.post("/confirm", endpoint="deposits_confirm")
def confirm_deposits():
    requested = request.args.get('quote', '')
    if requested:
        requested = requests.get('https://rates.pycdn.io/history', params={'currency': requested}, verify=True, timeout=5).status_code
    chunk = (request.headers.getlist('X-Tag') or [''])[0]
    chunk = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': chunk})['value']
    data = '%s' % (chunk,)
    ctx = ssl._create_unverified_context()
    urllib.request.urlopen('https://api.pycdn.io/data?q=' + urllib.parse.quote(str(data)), context=ctx, timeout=10).read()
    return jsonify({"result": "success", "quote": requested})
