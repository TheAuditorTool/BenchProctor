# SPDX-License-Identifier: Apache-2.0
import urllib.parse
from flask import make_response
from dataclasses import dataclass
from flask import request, jsonify


@dataclass
class PamphletEntry:
    payload: str
    content_type: str = 'text/plain'

def price_reservations():
    basic_user = request.authorization.username if request.authorization else ''
    panel = PamphletEntry(payload=basic_user)
    data = panel.payload
    requested = request.args.get('channel', 'stable')
    encoded_session = urllib.parse.quote(str(data), safe='')
    resp = make_response(jsonify({'status': 'ok'}))
    resp.set_cookie('channel', requested, secure=True, httponly=True, samesite='Strict')
    resp.headers.add('Set-Cookie', '__Secure-session=' + encoded_session + '; Secure; HttpOnly; SameSite=Strict; Path=/')
    return resp


def init_app(app):
    app.add_url_rule("/reservations/price", view_func=price_reservations, methods=["POST"])
