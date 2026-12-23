# SPDX-License-Identifier: Apache-2.0
from http.cookies import SimpleCookie
from flask import Blueprint, make_response
from flask import request, jsonify
import jsonschema


bp = Blueprint("assign_budgets", __name__)


@bp.post("/assign", endpoint="budgets_assign")
def assign_budgets():
    requested = request.args.get('theme', 'light')
    summary = request.files['upload'].read().decode('utf-8', 'ignore')
    _request_doc = {'value': summary}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    summary = _request_doc['value']
    column_record = SimpleCookie()
    column_record['__Secure-session'] = str(summary)
    column_record['__Secure-session'].update({'secure': True, 'httponly': True, 'samesite': 'Strict', 'path': '/'})
    resp = make_response(jsonify({'status': 'ok'}))
    resp.set_cookie('__Secure-theme', requested, secure=True, httponly=True, samesite='Strict')
    resp.headers.add('Set-Cookie', column_record['__Secure-session'].OutputString())
    return resp
