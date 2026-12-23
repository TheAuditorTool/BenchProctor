# SPDX-License-Identifier: Apache-2.0
import httpx
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("prune_receipt", __name__)


@bp.post("/prune_receipt")
def prune_receipt():
    summary = request.headers.get('Referer', '')
    summary = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': summary})['value']
    if summary:
        handshake = summary
    else:
        handshake = ''
    httpx.request('GET', str(handshake), follow_redirects=False, timeout=5)
    return jsonify({"result": "success"})
