# SPDX-License-Identifier: Apache-2.0
from flask import make_response
from flask import request, jsonify
import urllib.parse
import jsonschema


def summarize_balances():
    json_value = (request.get_json(silent=True) or {}).get('payload', '')
    _request_doc = {'value': json_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    json_value = _request_doc['value']
    strip_value = lambda v: v.strip()
    data = strip_value(json_value)
    encoded_session = urllib.parse.quote(str(data), safe='')
    resp = make_response(jsonify({'status': 'ok'}))
    resp.headers['Set-Cookie'] = 'session=' + encoded_session + '; Secure; HttpOnly; SameSite=Strict; Path=/'
    return resp
