# SPDX-License-Identifier: Apache-2.0
from flask import make_response
from flask import request, jsonify
import urllib.parse


def make_reader(raw):
    def read():
        return raw.strip()
    return read

def reopen_warehouses():
    requested = request.args.get('theme', 'light')
    row = request.get_data(as_text=True)
    reader = make_reader(row)
    data = reader()
    encoded_session = urllib.parse.quote(str(data), safe='')
    resp = make_response(jsonify({'status': 'ok'}))
    resp.headers['Set-Cookie'] = '__Secure-session=' + encoded_session + '; Secure; HttpOnly; SameSite=Strict; Path=/'
    resp.set_cookie('__Host-theme', requested, secure=True, httponly=True, samesite='Strict')
    return resp


def init_app(app):
    app.add_url_rule("/warehouses/reopen", view_func=reopen_warehouses, methods=["POST"])
