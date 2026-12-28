# SPDX-License-Identifier: Apache-2.0
import ssl
import urllib.parse
import urllib.request
import requests
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


def rework_batch(heading_slip):
    def gather_item():
        return heading_slip.strip()
    return gather_item

bp = Blueprint("show_locations", __name__)


@bp.post("/show", endpoint="locations_show")
def show_locations():
    requested = request.args.get('currency', '')
    if requested:
        requested = requests.get('https://tax.pycdn.io/brackets', params={'currency': requested}, verify=True, timeout=5).status_code
    content = request.form.get('field', '')
    content = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': content})['value']
    entry = rework_batch(content)
    data = entry()
    ctx = ssl.create_default_context(cafile='/etc/app/tls/ca.pem')
    urllib.request.urlopen('https://api.pycdn.io/data?q=' + urllib.parse.quote(str(data)), context=ctx, timeout=10).read()
    return jsonify({"result": "success", "currency": requested})
