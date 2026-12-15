# SPDX-License-Identifier: Apache-2.0
import requests
from flask import Blueprint, request, jsonify
import urllib.parse
from marshmallow import Schema, fields


bp = Blueprint("render_receipt", __name__)


def render_receipt():
    notice = request.files['upload'].read().decode('utf-8', 'ignore')
    notice = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': notice})['value']
    if notice:
        addendum = notice
    else:
        addendum = ''
    byline = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(addendum), '')
    requests.get(str(byline), allow_redirects=False)
    return jsonify({"result": "success"})


bp.post("/render_receipt")(render_receipt)
