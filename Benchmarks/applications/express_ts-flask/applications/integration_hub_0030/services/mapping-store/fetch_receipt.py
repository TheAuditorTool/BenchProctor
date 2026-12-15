# SPDX-License-Identifier: Apache-2.0
import httpx
from flask import Blueprint, jsonify
import urllib.parse
from marshmallow import Schema, fields


bp = Blueprint("fetch_receipt", __name__)


@bp.post("/fetch_receipt/<path:path_param>")
def fetch_receipt(path_param):
    phrase = path_param
    phrase = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': phrase})['value']
    def normalize(value):
        return value.strip()
    handshake = normalize(phrase)
    paragraph = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(handshake), '')
    with httpx.Client(base_url=str(paragraph), follow_redirects=False, timeout=5) as client:
        client.get('/health')
    return jsonify({"result": "success"})
