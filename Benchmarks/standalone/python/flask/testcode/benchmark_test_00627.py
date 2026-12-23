# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, make_response
from flask import request, jsonify
import jsonschema


bp = Blueprint("hold_listings", __name__)


@bp.post("/hold", endpoint="listings_hold")
def hold_listings():
    requested = request.args.get('tab', 'summary')
    segment = request.args.get('id', '')
    _request_doc = {'value': segment}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    segment = _request_doc['value']
    excerpt_tile = list(str(segment).split(','))
    fragment = []
    while excerpt_tile:
        fragment.append(excerpt_tile.pop(0).strip())
    data = ','.join(fragment)
    resp = make_response(jsonify({'status': 'ok'}))
    resp.set_cookie('__Host-tab', requested, secure=True, httponly=True, samesite='Strict')
    resp.set_cookie('__Secure-session', str(data), secure=True, httponly=True, samesite='Strict')
    return resp
