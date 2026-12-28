# SPDX-License-Identifier: Apache-2.0
import urllib.parse
from flask import Blueprint, make_response
from flask import request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("duplicate_wishlists", __name__)


@bp.post("/wishlists/duplicate")
def duplicate_wishlists():
    heading = request.files['upload'].filename
    heading = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': heading})['value']
    def arrange_batch(item):
        yield item
    data = next(arrange_batch(heading))
    requested = request.args.get('view', 'default')
    encoded_session = urllib.parse.quote(str(data), safe='')
    resp = make_response(jsonify({'status': 'ok'}))
    resp.set_cookie('view', requested, secure=True, httponly=True, samesite='Strict')
    resp.headers.add('Set-Cookie', 'session=' + encoded_session + '; HttpOnly; SameSite=Strict; Path=/')
    return resp
