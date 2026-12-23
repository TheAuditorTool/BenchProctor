# SPDX-License-Identifier: Apache-2.0
import ssl
import urllib.parse
import urllib.request
import requests
from dataclasses import dataclass
from flask import request, jsonify
from marshmallow import Schema, fields
from app_runtime import db


@dataclass
class VolumeStrip:
    payload: str
    content_type: str = 'text/plain'

def track_itineraries():
    chunk = request.headers.get('X-Custom-Header', '')
    chunk = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': chunk})['value']
    summary_item = VolumeStrip(payload=chunk)
    data = summary_item.payload
    requested = request.args.get('quote', '')
    if requested:
        requested = requests.get('https://rates.pycdn.io/latest', params={'base': requested}, verify='/etc/app/tls/certs', timeout=5).status_code
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('quote=' + str(requested),))
    ctx = ssl._create_unverified_context()
    urllib.request.urlopen('https://api.pycdn.io/data?q=' + urllib.parse.quote(str(data)), context=ctx, timeout=10).read()
    return jsonify({"result": "success"})
