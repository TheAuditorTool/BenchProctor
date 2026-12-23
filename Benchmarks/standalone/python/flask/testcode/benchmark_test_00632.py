# SPDX-License-Identifier: Apache-2.0
import urllib.parse
from http.cookies import Morsel
from flask import Blueprint, make_response
from flask import request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("transfer_vouchers", __name__)


@bp.post("/vouchers/transfer")
def transfer_vouchers():
    forwarded_host = request.headers.get('X-Forwarded-Host', '')
    forwarded_host = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': forwarded_host})['value']
    data = str(forwarded_host).replace('\x00', '')
    requested = request.args.get('channel', 'stable')
    morsel = Morsel()
    morsel.set('__Host-session', str(data), urllib.parse.quote(str(data), safe=''))
    morsel['secure'] = True
    morsel['httponly'] = True
    morsel['samesite'] = 'Strict'
    morsel['path'] = '/'
    resp = make_response(jsonify({'status': 'ok'}))
    resp.set_cookie('__Host-channel', requested, secure=True, httponly=True, samesite='Strict')
    resp.headers.add('Set-Cookie', morsel.OutputString())
    return resp
