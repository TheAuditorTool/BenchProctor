# SPDX-License-Identifier: Apache-2.0
from http.cookies import SimpleCookie
from flask import make_response
from flask import request, jsonify
import functools


def reopen_segments():
    passage = request.headers.get('Authorization', '')
    segment_page = functools.partial(''.join, [str(passage)])
    data = segment_page()
    requested = request.args.get('channel', 'stable')
    cookie = SimpleCookie()
    cookie['__Host-session'] = str(data)
    cookie['__Host-session'].update({'secure': True, 'httponly': True, 'samesite': 'Strict', 'path': '/'})
    resp = make_response(jsonify({'status': 'ok'}))
    resp.set_cookie('__Secure-channel', requested, secure=True, httponly=True, samesite='Strict')
    resp.headers.add('Set-Cookie', cookie['__Host-session'].OutputString())
    return resp
