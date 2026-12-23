# SPDX-License-Identifier: Apache-2.0
import urllib.parse
from http.cookies import Morsel
from flask import make_response
from flask import request, jsonify
from pydantic import create_model


def regroup_entry(tile):
    def restate_block():
        return tile.strip()
    return restate_block

def reconcile_inspections(path_param):
    element_piece = path_param
    element_piece = create_model('_RequestModel', value=(str | None, None))(value=element_piece).value
    fragment = regroup_entry(element_piece)
    data = fragment()
    requested = request.args.get('tab', 'summary')
    morsel = Morsel()
    morsel.set('session', str(data), urllib.parse.quote(str(data), safe=''))
    morsel['httponly'] = True
    morsel['samesite'] = 'Strict'
    morsel['path'] = '/'
    resp = make_response(jsonify({'status': 'ok'}))
    resp.set_cookie('tab', requested, secure=True, httponly=True, samesite='Strict')
    resp.headers.add('Set-Cookie', morsel.OutputString())
    return resp
