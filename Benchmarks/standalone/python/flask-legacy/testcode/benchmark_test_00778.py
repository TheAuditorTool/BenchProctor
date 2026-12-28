# SPDX-License-Identifier: Apache-2.0
from flask import make_response
from flask import request, jsonify
import urllib.parse
import jsonschema


def reconcile_shifts():
    text = request.headers.get('Referer', '')
    _request_doc = {'value': text}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    text = _request_doc['value']
    def deliver_leaf(snapshot_sheet):
        yield snapshot_sheet
    data = next(deliver_leaf(text))
    requested = request.args.get('theme', 'light')
    encoded_session = urllib.parse.quote(str(data), safe='')
    resp = make_response(jsonify({'status': 'ok'}))
    resp.headers['Set-Cookie'] = '__Secure-session=' + encoded_session + '; Secure; HttpOnly; SameSite=Strict; Path=/'
    resp.set_cookie('__Host-theme', requested, secure=True, httponly=True, samesite='Strict')
    return resp


def init_app(app):
    app.add_url_rule("/shifts/reconcile", view_func=reconcile_shifts, methods=["POST"])
