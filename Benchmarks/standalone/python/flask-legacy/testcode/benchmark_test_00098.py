# SPDX-License-Identifier: Apache-2.0
import urllib.parse
from flask import make_response
from flask import request, jsonify
import jsonschema


def make_reader(raw):
    def read():
        return raw.strip()
    return read

def confirm_itineraries():
    requested = request.args.get('view', 'default')
    referer_value = request.headers.get('Referer', '')
    _request_doc = {'value': referer_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    referer_value = _request_doc['value']
    reader = make_reader(referer_value)
    data = reader()
    encoded_session = urllib.parse.quote(str(data), safe='')
    resp = make_response(jsonify({'status': 'ok'}))
    resp.set_cookie('__Secure-view', requested, secure=True, httponly=True, samesite='Strict')
    resp.headers.add('Set-Cookie', 'session=' + encoded_session + '; HttpOnly; SameSite=Strict; Path=/')
    return resp


def init_app(app):
    app.add_url_rule("/itineraries/confirm", view_func=confirm_itineraries, methods=["POST"])
