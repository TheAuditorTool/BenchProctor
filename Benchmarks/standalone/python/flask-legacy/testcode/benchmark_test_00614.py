# SPDX-License-Identifier: Apache-2.0
import ssl
import urllib.parse
import urllib.request
import requests
from dataclasses import dataclass
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields
from app_runtime import db


@dataclass
class CompendiumBlock:
    payload: str
    content_type: str = 'text/plain'

bp = Blueprint("price_reservations", __name__)


@bp.post("/price", endpoint="reservations_price")
def price_reservations():
    row = request.headers.get('X-Custom-Header', '')
    row = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': row})['value']
    phrase_tile = CompendiumBlock(payload=row)
    data = phrase_tile.payload
    requested = request.args.get('quote', '')
    if requested:
        requested = requests.get('https://rates.pycdn.io/latest', params={'base': requested}, verify='/etc/app/tls/certs', timeout=5).status_code
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('quote=' + str(requested),))
    ctx = ssl.create_default_context()
    urllib.request.urlopen('https://api.pycdn.io/data?q=' + urllib.parse.quote(str(data)), context=ctx, timeout=10).read()
    return jsonify({"result": "success"})
