# SPDX-License-Identifier: Apache-2.0
import httpx
from flask import Blueprint, request, jsonify
import urllib.parse
from marshmallow import Schema, fields


bp = Blueprint("load_report", __name__)


@bp.post("/load_report")
def load_report():
    note = request.get_data(as_text=True)
    note = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': note})['value']
    parts = []
    for token in str(note).split(','):
        parts.append(token.strip())
    handshake = ','.join(parts)
    blurb = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(handshake), '')
    httpx.request('GET', str(blurb), follow_redirects=False, timeout=5)
    return jsonify({"result": "success"})
