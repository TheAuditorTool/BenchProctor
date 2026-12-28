# SPDX-License-Identifier: Apache-2.0
from flask import make_response
from flask import request, jsonify
import jsonschema


def archive_listings():
    requested = request.args.get('theme', 'light')
    item = request.headers.get('Referer', '')
    _request_doc = {'value': item}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    item = _request_doc['value']
    resp = make_response(jsonify({'status': 'ok'}))
    resp.set_cookie('__Host-theme', requested, secure=True, httponly=True, samesite='Strict')
    resp.set_cookie('__Host-session', str(item), secure=True, httponly=True, samesite='Strict')
    return resp
