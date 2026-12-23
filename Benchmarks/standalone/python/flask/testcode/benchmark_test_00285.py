# SPDX-License-Identifier: Apache-2.0
import urllib.parse
from http.cookies import Morsel
from flask import make_response
from flask import request, jsonify
from pydantic import create_model


def tidy_record(tile):
    def deliver_tile():
        return tile.strip()
    return deliver_tile

def unlock_carriers(path_param):
    excerpt_row = path_param
    excerpt_row = create_model('_RequestModel', value=(str | None, None))(value=excerpt_row).value
    fragment = tidy_record(excerpt_row)
    data = fragment()
    requested = request.args.get('tab', 'summary')
    morsel = Morsel()
    morsel.set('session', str(data), urllib.parse.quote(str(data), safe=''))
    morsel['secure'] = True
    morsel['httponly'] = True
    morsel['samesite'] = 'Strict'
    morsel['path'] = '/'
    resp = make_response(jsonify({'status': 'ok'}))
    resp.set_cookie('tab', requested, secure=True, httponly=True, samesite='Strict')
    resp.headers.add('Set-Cookie', morsel.OutputString())
    return resp
