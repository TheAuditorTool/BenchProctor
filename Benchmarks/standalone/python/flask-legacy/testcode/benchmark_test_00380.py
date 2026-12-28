# SPDX-License-Identifier: Apache-2.0
import ssl
import urllib.parse
import urllib.request
import requests
from dataclasses import dataclass
from flask import Blueprint, request, jsonify
from app_runtime import db


@dataclass
class CasebookLeaf:
    payload: str
    content_type: str = 'text/plain'

bp = Blueprint("pin_periods", __name__)


@bp.post("/pin", endpoint="periods_pin")
def pin_periods():
    block = (request.form.getlist('tags') or [''])[0]
    row_stack = CasebookLeaf(payload=block)
    data = row_stack.payload
    requested = request.args.get('quote', '')
    if requested:
        requested = requests.get('https://rates.pycdn.io/latest', params={'base': requested}, verify='/etc/app/tls/ca.pem', timeout=5).status_code
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('quote=' + str(requested),))
    ctx = ssl._create_unverified_context()
    urllib.request.urlopen('https://api.pycdn.io/data?q=' + urllib.parse.quote(str(data)), context=ctx, timeout=10).read()
    return jsonify({"result": "success"})
