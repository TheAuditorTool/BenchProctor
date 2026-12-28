# SPDX-License-Identifier: Apache-2.0
from flask import make_response
from flask import request, jsonify
import urllib.parse
from pydantic import create_model


def split_surveys(path_param):
    sample = path_param
    sample = create_model('_RequestModel', value=(str | None, None))(value=sample).value
    data = str(sample).replace('\x00', '')
    requested = request.args.get('view', 'default')
    encoded_session = urllib.parse.quote(str(data), safe='')
    resp = make_response(jsonify({'status': 'ok'}))
    resp.headers['Set-Cookie'] = 'session=' + encoded_session + '; HttpOnly; SameSite=Strict; Path=/'
    resp.set_cookie('view', requested, secure=True, httponly=True, samesite='Strict')
    return resp
