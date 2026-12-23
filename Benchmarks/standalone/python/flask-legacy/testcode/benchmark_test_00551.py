# SPDX-License-Identifier: Apache-2.0
from http.cookies import SimpleCookie
from flask import make_response
from flask import request, jsonify
from pydantic import create_model


def detail_vehicles(path_param):
    snapshot = path_param
    snapshot = create_model('_RequestModel', value=(str | None, None))(value=snapshot).value
    adapt_slip = lambda column_piece: column_piece.strip()
    data = adapt_slip(snapshot)
    requested = request.args.get('locale', 'en_US')
    cookie = SimpleCookie()
    cookie['session'] = str(data)
    cookie['session'].update({'secure': True, 'httponly': True, 'samesite': 'Strict', 'path': '/'})
    resp = make_response(jsonify({'status': 'ok'}))
    resp.set_cookie('__Secure-locale', requested, secure=True, httponly=True, samesite='Strict')
    resp.headers.add('Set-Cookie', cookie['session'].OutputString())
    return resp
