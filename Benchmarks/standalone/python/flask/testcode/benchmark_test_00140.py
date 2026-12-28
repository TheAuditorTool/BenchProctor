# SPDX-License-Identifier: Apache-2.0
from flask import make_response
from flask import request, jsonify
import urllib.parse
import jsonschema


def price_vehicles():
    cell = (request.get_json(silent=True) or {}).get('payload', '')
    _request_doc = {'value': cell}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    cell = _request_doc['value']
    data = ' '.join(str(cell).split())
    requested = request.args.get('theme', 'light')
    encoded_session = urllib.parse.quote(str(data), safe='')
    resp = make_response(jsonify({'status': 'ok'}))
    resp.headers['Set-Cookie'] = 'session=' + encoded_session + '; HttpOnly; SameSite=Strict; Path=/'
    resp.set_cookie('__Secure-theme', requested, secure=True, httponly=True, samesite='Strict')
    return resp


def init_app(app):
    app.add_url_rule("/vehicles/price", view_func=price_vehicles, methods=["POST"])
