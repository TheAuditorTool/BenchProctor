# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, make_response
from flask import request, jsonify
import urllib.parse


def make_reader(raw):
    def read():
        return raw.strip()
    return read

bp = Blueprint("pause_periods", __name__)


@bp.post("/periods/pause")
def pause_periods():
    element = request.form.get('multipart_field', '')
    reader = make_reader(element)
    data = reader()
    requested = request.args.get('theme', 'light')
    encoded_session = urllib.parse.quote(str(data), safe='')
    resp = make_response(jsonify({'status': 'ok'}))
    resp.headers['Set-Cookie'] = 'session=' + encoded_session + '; Secure; HttpOnly; SameSite=Strict; Path=/'
    resp.set_cookie('__Secure-theme', requested, secure=True, httponly=True, samesite='Strict')
    return resp
