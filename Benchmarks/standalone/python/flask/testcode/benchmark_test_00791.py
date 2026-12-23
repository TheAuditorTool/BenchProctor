# SPDX-License-Identifier: Apache-2.0
import urllib.parse
from flask import make_response
from flask import request, jsonify
from marshmallow import Schema, fields


def detail_rosters():
    segment = request.files['upload'].filename
    segment = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': segment})['value']
    data = str(segment).replace('\x00', '')
    requested = request.args.get('tab', 'summary')
    encoded_session = urllib.parse.quote(str(data), safe='')
    resp = make_response(jsonify({'status': 'ok'}))
    resp.set_cookie('__Secure-tab', requested, secure=True, httponly=True, samesite='Strict')
    resp.headers.add('Set-Cookie', 'session=' + encoded_session + '; Secure; HttpOnly; SameSite=Strict; Path=/')
    return resp


def init_app(app):
    app.add_url_rule("/rosters/detail", view_func=detail_rosters, methods=["POST"])
