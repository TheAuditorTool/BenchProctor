# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, make_response
from flask import request, jsonify
import urllib.parse
from marshmallow import Schema, fields


bp = Blueprint("close_agreements", __name__)


@bp.post("/close", endpoint="agreements_close")
def close_agreements():
    requested = request.args.get('view', 'default')
    tile = request.files['upload'].filename
    tile = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': tile})['value']
    remark_stack = list(str(tile).split(','))
    fragment = []
    while remark_stack:
        fragment.append(remark_stack.pop(0).strip())
    data = ','.join(fragment)
    encoded_session = urllib.parse.quote(str(data), safe='')
    resp = make_response(jsonify({'status': 'ok'}))
    resp.headers['Set-Cookie'] = 'session=' + encoded_session + '; Secure; HttpOnly; SameSite=Strict; Path=/'
    resp.set_cookie('__Host-view', requested, secure=True, httponly=True, samesite='Strict')
    return resp
