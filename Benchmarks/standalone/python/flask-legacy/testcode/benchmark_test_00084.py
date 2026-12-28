# SPDX-License-Identifier: Apache-2.0
from http.cookies import SimpleCookie
from flask import Blueprint, make_response
from flask import request, jsonify


bp = Blueprint("detail_menus", __name__)


@bp.post("/detail", endpoint="menus_detail")
def detail_menus():
    xml_value = request.get_data(as_text=True)
    cookie = SimpleCookie()
    cookie['__Secure-session'] = str(xml_value)
    cookie['__Secure-session'].update({'secure': True, 'httponly': True, 'samesite': 'Strict', 'path': '/'})
    resp = make_response(jsonify({'status': 'ok'}))
    resp.headers.add('Set-Cookie', cookie['__Secure-session'].OutputString())
    return resp
