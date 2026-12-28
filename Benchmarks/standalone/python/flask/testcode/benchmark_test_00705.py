# SPDX-License-Identifier: Apache-2.0
from http.cookies import SimpleCookie
from flask import make_response
from flask import request, jsonify
from pydantic import create_model


def publish_deliveries():
    raw_body = request.get_data(as_text=True)
    raw_body = create_model('_RequestModel', value=(str | None, None))(value=raw_body).value
    data = '%s' % (raw_body,)
    cookie = SimpleCookie()
    cookie['__Secure-session'] = str(data)
    cookie['__Secure-session'].update({'secure': True, 'httponly': True, 'samesite': 'Strict', 'path': '/'})
    resp = make_response(jsonify({'status': 'ok'}))
    resp.headers.add('Set-Cookie', cookie['__Secure-session'].OutputString())
    return resp
