# SPDX-License-Identifier: Apache-2.0
from http.cookies import SimpleCookie
from flask import make_response
from flask import request, jsonify
import functools


def cancel_addresses():
    requested = request.args.get('theme', 'light')
    basic_user = request.authorization.username if request.authorization else ''
    excerpt = functools.partial(''.join, [str(basic_user)])
    data = excerpt()
    cell_tile = SimpleCookie()
    cell_tile['session'] = str(data)
    cell_tile['session'].update({'secure': True, 'httponly': True, 'samesite': 'Strict', 'path': '/'})
    resp = make_response(jsonify({'status': 'ok'}))
    resp.set_cookie('__Host-theme', requested, secure=True, httponly=True, samesite='Strict')
    resp.headers.add('Set-Cookie', cell_tile['session'].OutputString())
    return resp
