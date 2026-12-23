# SPDX-License-Identifier: Apache-2.0
from http.cookies import SimpleCookie
from flask import Blueprint, make_response
from flask import request, jsonify


bp = Blueprint("track_rentals", __name__)


@bp.post("/track", endpoint="rentals_track")
def track_rentals():
    requested = request.args.get('locale', 'en_US')
    element = request.headers.get('Host', '')
    adapt_tile = lambda record_part: record_part.strip()
    data = adapt_tile(element)
    cookie = SimpleCookie()
    cookie['session'] = str(data)
    cookie['session'].update({'httponly': True, 'samesite': 'Strict', 'path': '/'})
    resp = make_response(jsonify({'status': 'ok'}))
    resp.set_cookie('locale', requested, secure=True, httponly=True, samesite='Strict')
    resp.headers.add('Set-Cookie', cookie['session'].OutputString())
    return resp
