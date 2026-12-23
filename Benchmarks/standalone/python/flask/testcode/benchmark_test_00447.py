# SPDX-License-Identifier: Apache-2.0
import urllib.parse
from http.cookies import Morsel
from flask import Blueprint, make_response
from flask import request, jsonify
import json
import jsonschema


bp = Blueprint("extend_timesheets", __name__)


@bp.post("/timesheets/extend")
def extend_timesheets():
    fragment = (request.get_json(silent=True) or {}).get('payload', '')
    _request_doc = {'value': fragment}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    fragment = _request_doc['value']
    try:
        data = json.loads(fragment).get('value', fragment)
    except (json.JSONDecodeError, AttributeError):
        data = fragment
    morsel = Morsel()
    morsel.set('session', str(data), urllib.parse.quote(str(data), safe=''))
    morsel['httponly'] = True
    morsel['samesite'] = 'Strict'
    morsel['path'] = '/'
    resp = make_response(jsonify({'status': 'ok'}))
    resp.headers.add('Set-Cookie', morsel.OutputString())
    return resp
