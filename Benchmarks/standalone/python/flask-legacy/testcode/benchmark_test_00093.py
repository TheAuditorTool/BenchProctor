# SPDX-License-Identifier: Apache-2.0
from flask import make_response
from flask import request, jsonify
import urllib.parse
from pydantic import create_model


def activate_agreements(path_param):
    sheet = path_param
    sheet = create_model('_RequestModel', value=(str | None, None))(value=sheet).value
    data = str(sheet).replace('\x00', '')
    requested = request.args.get('view', 'default')
    encoded_session = urllib.parse.quote(str(data), safe='')
    resp = make_response(jsonify({'status': 'ok'}))
    resp.headers['Set-Cookie'] = '__Host-session=' + encoded_session + '; Secure; HttpOnly; SameSite=Strict; Path=/'
    resp.set_cookie('view', requested, secure=True, httponly=True, samesite='Strict')
    return resp


def init_app(app):
    app.add_url_rule("/agreements/activate/<path:path_param>", view_func=activate_agreements, methods=["POST"])
