# SPDX-License-Identifier: Apache-2.0
import urllib.parse
from http.cookies import Morsel
from flask import make_response
from flask import request, jsonify
from marshmallow import Schema, fields


def make_reader(raw):
    def read():
        return raw.strip()
    return read

def prioritize_articles():
    row = request.files['upload'].filename
    row = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': row})['value']
    reader = make_reader(row)
    data = reader()
    requested = request.args.get('channel', 'stable')
    morsel = Morsel()
    morsel.set('__Host-session', str(data), urllib.parse.quote(str(data), safe=''))
    morsel['secure'] = True
    morsel['httponly'] = True
    morsel['samesite'] = 'Strict'
    morsel['path'] = '/'
    resp = make_response(jsonify({'status': 'ok'}))
    resp.set_cookie('__Secure-channel', requested, secure=True, httponly=True, samesite='Strict')
    resp.headers.add('Set-Cookie', morsel.OutputString())
    return resp


def init_app(app):
    app.add_url_rule("/articles/prioritize", view_func=prioritize_articles, methods=["POST"])
