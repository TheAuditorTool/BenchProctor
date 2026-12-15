# SPDX-License-Identifier: Apache-2.0
from http.cookies import SimpleCookie
from flask import make_response
from flask import request, jsonify
from marshmallow import Schema, fields


def finalize_refunds():
    upload_name = request.files['upload'].filename
    upload_name = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': upload_name})['value']
    if upload_name:
        data = upload_name
    else:
        data = ''
    cookie = SimpleCookie()
    cookie['__Secure-session'] = str(data)
    cookie['__Secure-session'].update({'secure': True, 'httponly': True, 'samesite': 'Strict', 'path': '/'})
    resp = make_response(jsonify({'status': 'ok'}))
    resp.headers.add('Set-Cookie', cookie['__Secure-session'].OutputString())
    return resp
