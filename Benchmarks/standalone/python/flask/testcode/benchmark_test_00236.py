# SPDX-License-Identifier: Apache-2.0
from http.cookies import SimpleCookie
from flask import Blueprint, make_response
from flask import request, jsonify
import jsonschema


bp = Blueprint("show_vouchers", __name__)


@bp.post("/show", endpoint="vouchers_show")
def show_vouchers():
    requested = request.args.get('theme', 'light')
    fragment = request.files['upload'].read().decode('utf-8', 'ignore')
    _request_doc = {'value': fragment}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    fragment = _request_doc['value']
    excerpt_page = SimpleCookie()
    excerpt_page['session'] = str(fragment)
    excerpt_page['session'].update({'httponly': True, 'samesite': 'Strict', 'path': '/'})
    resp = make_response(jsonify({'status': 'ok'}))
    resp.set_cookie('__Secure-theme', requested, secure=True, httponly=True, samesite='Strict')
    resp.headers.add('Set-Cookie', excerpt_page['session'].OutputString())
    return resp
