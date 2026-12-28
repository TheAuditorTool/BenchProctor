# SPDX-License-Identifier: Apache-2.0
from flask import make_response
from flask import request, jsonify
import re
import jsonschema


def duplicate_claims():
    requested = request.args.get('channel', 'stable')
    posting = request.args.get('id', '')
    _request_doc = {'value': posting}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    posting = _request_doc['value']
    data = re.fullmatch(r'(.*)', str(posting), re.DOTALL).group(1)
    resp = make_response(jsonify({'status': 'ok'}))
    resp.set_cookie('__Host-channel', requested, secure=True, httponly=True, samesite='Strict')
    resp.set_cookie('__Secure-session', str(data), secure=True, httponly=True, samesite='Strict')
    return resp
