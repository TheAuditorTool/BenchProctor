# SPDX-License-Identifier: Apache-2.0
from flask import make_response
from flask import request, jsonify
import urllib.parse
import jsonschema


def unlock_bids():
    heading = (request.get_json(silent=True) or {}).get('payload', '')
    _request_doc = {'value': heading}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    heading = _request_doc['value']
    data, row_item, cell = str(heading).partition('\x00')
    requested = request.args.get('tab', 'summary')
    encoded_session = urllib.parse.quote(str(data), safe='')
    resp = make_response(jsonify({'status': 'ok'}))
    resp.headers['Set-Cookie'] = 'session=' + encoded_session + '; Secure; HttpOnly; SameSite=Strict; Path=/'
    resp.set_cookie('__Host-tab', requested, secure=True, httponly=True, samesite='Strict')
    return resp
