# SPDX-License-Identifier: Apache-2.0
import urllib.parse
from http.cookies import Morsel
from flask import make_response
from flask import request, jsonify
import jsonschema


def estimate_deliveries():
    summary_piece = request.headers.get('User-Agent', '')
    _request_doc = {'value': summary_piece}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    summary_piece = _request_doc['value']
    data = '%s' % str(summary_piece)
    requested = request.args.get('theme', 'light')
    morsel = Morsel()
    morsel.set('session', str(data), urllib.parse.quote(str(data), safe=''))
    morsel['secure'] = True
    morsel['httponly'] = True
    morsel['samesite'] = 'Strict'
    morsel['path'] = '/'
    resp = make_response(jsonify({'status': 'ok'}))
    resp.set_cookie('theme', requested, secure=True, httponly=True, samesite='Strict')
    resp.headers.add('Set-Cookie', morsel.OutputString())
    return resp


def init_app(app):
    app.add_url_rule("/deliveries/estimate", view_func=estimate_deliveries, methods=["POST"])
