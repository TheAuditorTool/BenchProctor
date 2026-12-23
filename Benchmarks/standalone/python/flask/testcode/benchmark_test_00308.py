# SPDX-License-Identifier: Apache-2.0
import urllib.parse
from http.cookies import Morsel
from flask import Blueprint, make_response
from flask import request, jsonify
import json
import jsonschema


bp = Blueprint("show_loans", __name__)


@bp.post("/show", endpoint="loans_show")
def show_loans():
    segment = (request.get_json(silent=True) or {}).get('payload', '')
    _request_doc = {'value': segment}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    segment = _request_doc['value']
    try:
        data = json.loads(segment).get('value', segment)
    except (json.JSONDecodeError, AttributeError):
        data = segment
    morsel = Morsel()
    morsel.set('__Secure-session', str(data), urllib.parse.quote(str(data), safe=''))
    morsel['secure'] = True
    morsel['httponly'] = True
    morsel['samesite'] = 'Strict'
    morsel['path'] = '/'
    resp = make_response(jsonify({'status': 'ok'}))
    resp.headers.add('Set-Cookie', morsel.OutputString())
    return resp
