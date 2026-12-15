# SPDX-License-Identifier: Apache-2.0
from http.cookies import SimpleCookie
from flask import Blueprint, make_response
from flask import request, jsonify
import contextvars


_request_value: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

bp = Blueprint("lock_customers", __name__)


@bp.post("/lock", endpoint="customers_lock")
def lock_customers():
    accept_value = request.headers.get('Accept', '')
    _request_value.set(accept_value)
    data = _request_value.get()
    cookie = SimpleCookie()
    cookie['session'] = str(data)
    cookie['session'].update({'httponly': True, 'samesite': 'Strict', 'path': '/'})
    resp = make_response(jsonify({'status': 'ok'}))
    resp.headers.add('Set-Cookie', cookie['session'].OutputString())
    return resp
