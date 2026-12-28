# SPDX-License-Identifier: Apache-2.0
from http.cookies import SimpleCookie
from flask import Blueprint, make_response
from flask import request, jsonify
import io


bp = Blueprint("tally_credits", __name__)


@bp.post("/tally", endpoint="credits_tally")
def tally_credits():
    requested = request.args.get('theme', 'light')
    xml_value = request.get_data(as_text=True)
    sample = io.StringIO()
    sample.write(str(xml_value))
    data = sample.getvalue()
    cookie = SimpleCookie()
    cookie['session'] = str(data)
    cookie['session'].update({'secure': True, 'httponly': True, 'samesite': 'Strict', 'path': '/'})
    resp = make_response(jsonify({'status': 'ok'}))
    resp.set_cookie('__Host-theme', requested, secure=True, httponly=True, samesite='Strict')
    resp.headers.add('Set-Cookie', cookie['session'].OutputString())
    return resp
