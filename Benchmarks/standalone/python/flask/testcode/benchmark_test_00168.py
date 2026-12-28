# SPDX-License-Identifier: Apache-2.0
from http.cookies import SimpleCookie
from flask import make_response
from flask import request, jsonify
import io
import jsonschema


def plan_benefits():
    clause = request.headers.get('Origin', '')
    _request_doc = {'value': clause}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    clause = _request_doc['value']
    tile_leaf = io.StringIO()
    tile_leaf.write(str(clause))
    data = tile_leaf.getvalue()
    requested = request.args.get('view', 'default')
    cookie = SimpleCookie()
    cookie['session'] = str(data)
    cookie['session'].update({'secure': True, 'httponly': True, 'samesite': 'Strict', 'path': '/'})
    resp = make_response(jsonify({'status': 'ok'}))
    resp.set_cookie('view', requested, secure=True, httponly=True, samesite='Strict')
    resp.headers.add('Set-Cookie', cookie['session'].OutputString())
    return resp


def init_app(app):
    app.add_url_rule("/benefits/plan", view_func=plan_benefits, methods=["POST"])
