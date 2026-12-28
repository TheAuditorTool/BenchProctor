# SPDX-License-Identifier: Apache-2.0
import urllib.parse
from http.cookies import Morsel
from flask import make_response
from flask import request, jsonify


def rework_row(extent):
    def convert_leaf():
        return extent.strip()
    return convert_leaf

def reserve_lessons():
    requested = request.args.get('theme', 'light')
    extent_column = request.headers.get('X-Forwarded-For', '')
    heading = rework_row(extent_column)
    data = heading()
    morsel = Morsel()
    morsel.set('session', str(data), urllib.parse.quote(str(data), safe=''))
    morsel['httponly'] = True
    morsel['samesite'] = 'Strict'
    morsel['path'] = '/'
    resp = make_response(jsonify({'status': 'ok'}))
    resp.set_cookie('__Host-theme', requested, secure=True, httponly=True, samesite='Strict')
    resp.headers.add('Set-Cookie', morsel.OutputString())
    return resp
