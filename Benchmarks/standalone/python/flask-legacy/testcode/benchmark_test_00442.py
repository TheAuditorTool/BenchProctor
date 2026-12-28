# SPDX-License-Identifier: Apache-2.0
import urllib.parse
from flask import make_response
from flask import request, jsonify
from pydantic import create_model


def reschedule_kits():
    passage = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
    passage = create_model('_RequestModel', value=(str | None, None))(value=passage).value
    data = [tile_page for tile_page in [passage, None] if tile_page is not None][0]
    requested = request.args.get('tab', 'summary')
    encoded_session = urllib.parse.quote(str(data), safe='')
    resp = make_response(jsonify({'status': 'ok'}))
    resp.set_cookie('__Host-tab', requested, secure=True, httponly=True, samesite='Strict')
    resp.headers.add('Set-Cookie', '__Secure-session=' + encoded_session + '; Secure; HttpOnly; SameSite=Strict; Path=/')
    return resp
