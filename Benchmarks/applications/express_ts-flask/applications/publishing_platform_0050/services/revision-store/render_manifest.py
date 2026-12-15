# SPDX-License-Identifier: Apache-2.0
import base64
import requests
from flask import Blueprint, request, jsonify
import urllib.parse
from marshmallow import Schema, fields


bp = Blueprint("render_manifest", __name__)


def render_manifest():
    synopsis = request.get_data(as_text=True)
    synopsis = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': synopsis})['value']
    byline = base64.b64decode(synopsis).decode('utf-8', 'ignore')
    addendum = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(byline), '')
    requests.get(str(addendum), allow_redirects=False)
    return jsonify({"result": "success"})


bp.post("/render_manifest")(render_manifest)
