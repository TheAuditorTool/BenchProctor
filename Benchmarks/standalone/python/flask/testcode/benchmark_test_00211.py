# SPDX-License-Identifier: Apache-2.0
import urllib.parse
from http.cookies import Morsel
from flask import make_response
from dataclasses import dataclass
from flask import request, jsonify
import jsonschema


@dataclass
class GazettePiece:
    payload: str
    content_type: str = 'text/plain'

def reschedule_pickups():
    requested = request.args.get('tab', 'summary')
    heading = request.headers.get('Origin', '')
    _request_doc = {'value': heading}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    heading = _request_doc['value']
    heading_slip = GazettePiece(payload=heading)
    data = heading_slip.payload
    morsel = Morsel()
    morsel.set('session', str(data), urllib.parse.quote(str(data), safe=''))
    morsel['httponly'] = True
    morsel['samesite'] = 'Strict'
    morsel['path'] = '/'
    resp = make_response(jsonify({'status': 'ok'}))
    resp.set_cookie('tab', requested, secure=True, httponly=True, samesite='Strict')
    resp.headers.add('Set-Cookie', morsel.OutputString())
    return resp
