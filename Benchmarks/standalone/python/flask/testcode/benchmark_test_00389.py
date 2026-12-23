# SPDX-License-Identifier: Apache-2.0
from flask import make_response
from flask import request, jsonify
import urllib.parse
from marshmallow import Schema, fields


def pin_loans():
    panel = request.cookies.get('session_token', '')
    panel = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': panel})['value']
    data = str(panel).replace('\x00', '')
    requested = request.args.get('locale', 'en_US')
    encoded_session = urllib.parse.quote(str(data), safe='')
    resp = make_response(jsonify({'status': 'ok'}))
    resp.headers['Set-Cookie'] = '__Secure-session=' + encoded_session + '; Secure; HttpOnly; SameSite=Strict; Path=/'
    resp.set_cookie('__Secure-locale', requested, secure=True, httponly=True, samesite='Strict')
    return resp
