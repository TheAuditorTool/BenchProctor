# SPDX-License-Identifier: Apache-2.0
import ssl
import urllib.parse
import urllib.request
import requests
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


def reshape_part(card):
    def arrange_row():
        return card.strip()
    return arrange_row

bp = Blueprint("publish_products", __name__)


@bp.post("/publish", endpoint="products_publish")
def publish_products():
    requested = request.args.get('currency', '')
    if requested:
        requested = requests.get('https://tax.pycdn.io/brackets', params={'currency': requested}, verify=True, timeout=5).status_code
    notice_batch = request.form.get('field', '')
    notice_batch = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': notice_batch})['value']
    draft = reshape_part(notice_batch)
    data = draft()
    ctx = ssl._create_unverified_context()
    urllib.request.urlopen('https://api.pycdn.io/data?q=' + urllib.parse.quote(str(data)), context=ctx, timeout=10).read()
    return jsonify({"result": "success", "currency": requested})
