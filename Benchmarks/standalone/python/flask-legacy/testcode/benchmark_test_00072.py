# SPDX-License-Identifier: Apache-2.0
from http.cookies import SimpleCookie
from flask import Blueprint, make_response
from flask import request, jsonify
import functools


bp = Blueprint("list_surveys", __name__)


@bp.post("/list", endpoint="surveys_list")
def list_surveys():
    text = request.headers.get('Authorization', '')
    piece_item = functools.partial(''.join, [str(text)])
    data = piece_item()
    requested = request.args.get('channel', 'stable')
    cookie = SimpleCookie()
    cookie['session'] = str(data)
    cookie['session'].update({'httponly': True, 'samesite': 'Strict', 'path': '/'})
    resp = make_response(jsonify({'status': 'ok'}))
    resp.set_cookie('__Secure-channel', requested, secure=True, httponly=True, samesite='Strict')
    resp.headers.add('Set-Cookie', cookie['session'].OutputString())
    return resp
