# SPDX-License-Identifier: Apache-2.0
from http.cookies import SimpleCookie
from flask import Blueprint, make_response
from flask import request, jsonify
from pydantic import create_model


bp = Blueprint("reassign_carriers", __name__)


@bp.post("/reassign/<path:path_param>", endpoint="carriers_reassign")
def reassign_carriers(path_param):
    caption = path_param
    caption = create_model('_RequestModel', value=(str | None, None))(value=caption).value
    tidy_entry = lambda panel_unit: panel_unit.strip()
    data = tidy_entry(caption)
    requested = request.args.get('locale', 'en_US')
    cookie = SimpleCookie()
    cookie['session'] = str(data)
    cookie['session'].update({'httponly': True, 'samesite': 'Strict', 'path': '/'})
    resp = make_response(jsonify({'status': 'ok'}))
    resp.set_cookie('__Secure-locale', requested, secure=True, httponly=True, samesite='Strict')
    resp.headers.add('Set-Cookie', cookie['session'].OutputString())
    return resp
