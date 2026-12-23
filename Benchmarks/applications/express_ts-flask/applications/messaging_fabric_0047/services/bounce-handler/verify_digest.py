# SPDX-License-Identifier: Apache-2.0
import requests
from flask import Blueprint, request, jsonify
import urllib.parse
from marshmallow import Schema, fields


bp = Blueprint("verify_digest", __name__)


@bp.post("/verify_digest")
def verify_digest():
    tagline = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
    tagline = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': tagline})['value']
    if tagline:
        bulletin = tagline
    else:
        bulletin = ''
    bulletin = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(bulletin), '')
    requests.get(str(bulletin), allow_redirects=False)
    return jsonify({"result": "success"})
