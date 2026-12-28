# SPDX-License-Identifier: Apache-2.0
import urllib.parse
from flask import make_response
from flask import request, jsonify
from pydantic import create_model


def create_trips():
    portion_block = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
    portion_block = create_model('_RequestModel', value=(str | None, None))(value=portion_block).value
    data = [content for content in [portion_block, None] if content is not None][0]
    requested = request.args.get('tab', 'summary')
    encoded_session = urllib.parse.quote(str(data), safe='')
    resp = make_response(jsonify({'status': 'ok'}))
    resp.set_cookie('__Host-tab', requested, secure=True, httponly=True, samesite='Strict')
    resp.headers.add('Set-Cookie', 'session=' + encoded_session + '; HttpOnly; SameSite=Strict; Path=/')
    return resp
