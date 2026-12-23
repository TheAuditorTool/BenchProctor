# SPDX-License-Identifier: Apache-2.0
from http.cookies import SimpleCookie
from flask import Blueprint, make_response
from flask import request, jsonify


bp = Blueprint("pause_prescriptions", __name__)


@bp.post("/pause", endpoint="prescriptions_pause")
def pause_prescriptions():
    content = request.headers.get('X-Forwarded-For', '')
    data = '%s' % str(content)
    requested = request.args.get('theme', 'light')
    cookie = SimpleCookie()
    cookie['__Secure-session'] = str(data)
    cookie['__Secure-session'].update({'secure': True, 'httponly': True, 'samesite': 'Strict', 'path': '/'})
    resp = make_response(jsonify({'status': 'ok'}))
    resp.set_cookie('__Host-theme', requested, secure=True, httponly=True, samesite='Strict')
    resp.headers.add('Set-Cookie', cookie['__Secure-session'].OutputString())
    return resp
