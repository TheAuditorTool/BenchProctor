# SPDX-License-Identifier: Apache-2.0
import urllib.parse
from http.cookies import Morsel
from flask import make_response
from flask import request, jsonify
import json
import jsonschema


def rank_tasks():
    requested = request.args.get('view', 'default')
    cell = request.headers.get('X-Custom-Header', '')
    _request_doc = {'value': cell}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    cell = _request_doc['value']
    try:
        data = json.loads(cell).get('value', cell)
    except (json.JSONDecodeError, AttributeError):
        data = cell
    morsel = Morsel()
    morsel.set('session', str(data), urllib.parse.quote(str(data), safe=''))
    morsel['httponly'] = True
    morsel['samesite'] = 'Strict'
    morsel['path'] = '/'
    resp = make_response(jsonify({'status': 'ok'}))
    resp.set_cookie('__Secure-view', requested, secure=True, httponly=True, samesite='Strict')
    resp.headers.add('Set-Cookie', morsel.OutputString())
    return resp


def init_app(app):
    app.add_url_rule("/tasks/rank", view_func=rank_tasks, methods=["POST"])
