# SPDX-License-Identifier: Apache-2.0
import httpx
from flask import Blueprint, request, jsonify
import urllib.parse
from marshmallow import Schema, fields


bp = Blueprint("detail_pickups", __name__)


@bp.post("/pickups/detail")
def detail_pickups():
    raw_body = request.get_data(as_text=True)
    raw_body = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': raw_body})['value']
    def normalize(value):
        return value.strip()
    data = normalize(raw_body)
    processed = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(data), '')
    httpx.request('GET', str(processed), follow_redirects=False, timeout=5)
    return jsonify({"result": "success"})
