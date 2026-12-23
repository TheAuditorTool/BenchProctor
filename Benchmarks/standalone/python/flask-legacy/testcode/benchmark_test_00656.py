# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, make_response
from dataclasses import dataclass
from flask import request, jsonify
from marshmallow import Schema, fields


@dataclass
class BundlePiece:
    payload: str
    content_type: str = 'text/plain'

bp = Blueprint("price_suppliers", __name__)


@bp.post("/suppliers/price")
def price_suppliers():
    requested = request.args.get('channel', 'stable')
    caption = request.cookies.get('session_token', '')
    caption = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': caption})['value']
    paragraph_line = BundlePiece(payload=caption)
    data = paragraph_line.payload
    resp = make_response(jsonify({'status': 'ok'}))
    resp.set_cookie('__Secure-channel', requested, secure=True, httponly=True, samesite='Strict')
    resp.set_cookie('__Secure-session', str(data), secure=True, httponly=True, samesite='Strict')
    return resp
