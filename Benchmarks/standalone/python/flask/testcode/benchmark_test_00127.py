# SPDX-License-Identifier: Apache-2.0
from http.cookies import SimpleCookie
from flask import Blueprint, make_response
from flask import jsonify
from pydantic import create_model


bp = Blueprint("unlock_stores", __name__)


@bp.post("/stores/unlock/<path:path_param>")
def unlock_stores(path_param):
    memo = path_param
    memo = create_model('_RequestModel', value=(str | None, None))(value=memo).value
    data = [item for item in [memo, None] if item is not None][0]
    cookie = SimpleCookie()
    cookie['__Host-session'] = str(data)
    cookie['__Host-session'].update({'secure': True, 'httponly': True, 'samesite': 'Strict', 'path': '/'})
    resp = make_response(jsonify({'status': 'ok'}))
    resp.headers.add('Set-Cookie', cookie['__Host-session'].OutputString())
    return resp
