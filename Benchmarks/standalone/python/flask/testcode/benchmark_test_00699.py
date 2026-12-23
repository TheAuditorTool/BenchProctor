# SPDX-License-Identifier: Apache-2.0
from http.cookies import SimpleCookie
from flask import Blueprint, make_response
from flask import request, jsonify
import functools


bp = Blueprint("rate_shipments", __name__)


@bp.post("/rate", endpoint="shipments_rate")
def rate_shipments():
    requested = request.args.get('theme', 'light')
    basic_user = request.authorization.username if request.authorization else ''
    summary = functools.partial(''.join, [str(basic_user)])
    data = summary()
    notice_piece = SimpleCookie()
    notice_piece['session'] = str(data)
    notice_piece['session'].update({'httponly': True, 'samesite': 'Strict', 'path': '/'})
    resp = make_response(jsonify({'status': 'ok'}))
    resp.set_cookie('__Host-theme', requested, secure=True, httponly=True, samesite='Strict')
    resp.headers.add('Set-Cookie', notice_piece['session'].OutputString())
    return resp
