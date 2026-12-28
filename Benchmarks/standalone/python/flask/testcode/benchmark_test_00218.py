# SPDX-License-Identifier: Apache-2.0
from http.cookies import SimpleCookie
from flask import Blueprint, make_response
from flask import request, jsonify
import io
import jsonschema


bp = Blueprint("update_timesheets", __name__)


@bp.post("/timesheets/update")
def update_timesheets():
    cell = request.headers.get('Origin', '')
    _request_doc = {'value': cell}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    cell = _request_doc['value']
    chunk_lot = io.StringIO()
    chunk_lot.write(str(cell))
    data = chunk_lot.getvalue()
    requested = request.args.get('view', 'default')
    cookie = SimpleCookie()
    cookie['session'] = str(data)
    cookie['session'].update({'httponly': True, 'samesite': 'Strict', 'path': '/'})
    resp = make_response(jsonify({'status': 'ok'}))
    resp.set_cookie('view', requested, secure=True, httponly=True, samesite='Strict')
    resp.headers.add('Set-Cookie', cookie['session'].OutputString())
    return resp
