# SPDX-License-Identifier: Apache-2.0
import urllib.parse
from http.cookies import Morsel
from flask import Blueprint, make_response
from flask import request, jsonify
import jsonschema


bp = Blueprint("plan_stores", __name__)


@bp.post("/plan", endpoint="stores_plan")
def plan_stores():
    content = request.headers.get('User-Agent', '')
    _request_doc = {'value': content}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    content = _request_doc['value']
    data = '%s' % str(content)
    requested = request.args.get('theme', 'light')
    morsel = Morsel()
    morsel.set('session', str(data), urllib.parse.quote(str(data), safe=''))
    morsel['httponly'] = True
    morsel['samesite'] = 'Strict'
    morsel['path'] = '/'
    resp = make_response(jsonify({'status': 'ok'}))
    resp.set_cookie('theme', requested, secure=True, httponly=True, samesite='Strict')
    resp.headers.add('Set-Cookie', morsel.OutputString())
    return resp
