# SPDX-License-Identifier: Apache-2.0
from http.cookies import SimpleCookie
from flask import Blueprint, make_response
from flask import request, jsonify


bp = Blueprint("track_vendors", __name__)


@bp.post("/track", endpoint="vendors_track")
def track_vendors():
    requested = request.args.get('locale', 'en_US')
    element = request.headers.get('Host', '')
    lay_record = lambda phrase_sheet: phrase_sheet.strip()
    data = lay_record(element)
    cookie = SimpleCookie()
    cookie['__Host-session'] = str(data)
    cookie['__Host-session'].update({'secure': True, 'httponly': True, 'samesite': 'Strict', 'path': '/'})
    resp = make_response(jsonify({'status': 'ok'}))
    resp.set_cookie('locale', requested, secure=True, httponly=True, samesite='Strict')
    resp.headers.add('Set-Cookie', cookie['__Host-session'].OutputString())
    return resp
