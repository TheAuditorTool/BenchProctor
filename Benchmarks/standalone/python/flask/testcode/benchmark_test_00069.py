# SPDX-License-Identifier: Apache-2.0
from http.cookies import SimpleCookie
from flask import make_response
from flask import request, jsonify
import jsonschema


def cancel_periods():
    referer_value = request.headers.get('Referer', '')
    _request_doc = {'value': referer_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    referer_value = _request_doc['value']
    cookie = SimpleCookie()
    cookie['session'] = str(referer_value)
    cookie['session'].update({'httponly': True, 'samesite': 'Strict', 'path': '/'})
    resp = make_response(jsonify({'status': 'ok'}))
    resp.headers.add('Set-Cookie', cookie['session'].OutputString())
    return resp


def init_app(app):
    app.add_url_rule("/periods/cancel", view_func=cancel_periods, methods=["POST"])
