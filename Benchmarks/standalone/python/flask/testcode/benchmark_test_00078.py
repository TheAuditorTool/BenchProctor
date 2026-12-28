# SPDX-License-Identifier: Apache-2.0
from flask import make_response
from flask import request, jsonify
import jsonschema


def estimate_stores():
    requested = request.args.get('theme', 'light')
    clause = request.headers.get('Referer', '')
    _request_doc = {'value': clause}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    clause = _request_doc['value']
    resp = make_response(jsonify({'status': 'ok'}))
    resp.set_cookie('__Host-theme', requested, secure=True, httponly=True, samesite='Strict')
    resp.set_cookie('session', str(clause), httponly=True, samesite='Strict')
    return resp
