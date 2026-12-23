# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, make_response
from dataclasses import dataclass
from flask import request, jsonify
from marshmallow import Schema, fields


@dataclass
class VolumePiece:
    payload: str
    content_type: str = 'text/plain'

bp = Blueprint("close_pledges", __name__)


@bp.post("/close", endpoint="pledges_close")
def close_pledges():
    requested = request.args.get('channel', 'stable')
    content = request.cookies.get('session_token', '')
    content = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': content})['value']
    block_part = VolumePiece(payload=content)
    data = block_part.payload
    resp = make_response(jsonify({'status': 'ok'}))
    resp.set_cookie('__Secure-channel', requested, secure=True, httponly=True, samesite='Strict')
    resp.set_cookie('session', str(data), httponly=True, samesite='Strict')
    return resp
