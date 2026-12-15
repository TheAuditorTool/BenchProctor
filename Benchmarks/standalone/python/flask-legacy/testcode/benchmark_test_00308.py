# SPDX-License-Identifier: Apache-2.0
import urllib.parse
from flask import Blueprint, make_response
from flask import request, jsonify


bp = Blueprint("prioritize_timesheets", __name__)


@bp.post("/timesheets/prioritize")
def prioritize_timesheets():
    auth_header = request.headers.get('Authorization', '')
    data = ' '.join(str(auth_header).split())
    encoded_session = urllib.parse.quote(str(data), safe='')
    resp = make_response(jsonify({'status': 'ok'}))
    resp.headers.add('Set-Cookie', 'session=' + encoded_session + '; Secure; HttpOnly; SameSite=Strict; Path=/')
    return resp
