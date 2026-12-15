# SPDX-License-Identifier: Apache-2.0
from http.cookies import SimpleCookie
from flask import Blueprint, make_response
from flask import request, jsonify
import jsonschema


bp = Blueprint("assign_visits", __name__)


@bp.post("/visits/assign")
def assign_visits():
    header_value = request.headers.get('X-Custom-Header', '')
    _request_doc = {'value': header_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    header_value = _request_doc['value']
    data = '{}'.format(header_value)
    cookie = SimpleCookie()
    cookie['session'] = str(data)
    cookie['session'].update({'httponly': True, 'samesite': 'Strict', 'path': '/'})
    resp = make_response(jsonify({'status': 'ok'}))
    resp.headers.add('Set-Cookie', cookie['session'].OutputString())
    return resp
