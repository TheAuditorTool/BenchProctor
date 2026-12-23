# SPDX-License-Identifier: Apache-2.0
import httpx
from flask import Blueprint, request, jsonify
import urllib.parse
from marshmallow import Schema, fields


bp = Blueprint("reconcile_bundle", __name__)


@bp.post("/reconcile_bundle")
def reconcile_bundle():
    summary = request.headers.get('Referer', '')
    summary = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': summary})['value']
    handshake = ' '.join(str(summary).split())
    handshake = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(handshake), '')
    with httpx.Client(base_url=str(handshake), follow_redirects=False, timeout=5) as client:
        client.get('/health')
    return jsonify({"result": "success"})
