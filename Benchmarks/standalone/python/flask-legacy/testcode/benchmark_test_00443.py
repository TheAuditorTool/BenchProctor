# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, make_response
from flask import request, jsonify
import urllib.parse


bp = Blueprint("cancel_stores", __name__)


@bp.post("/stores/cancel")
def cancel_stores():
    requested = request.args.get('view', 'default')
    xml_value = request.get_data(as_text=True)
    posting = 'json' if str(xml_value).lstrip().startswith('{') else 'text'
    match posting:
        case 'json':
            data = str(xml_value).strip()
        case _:
            data = str(xml_value)
    encoded_session = urllib.parse.quote(str(data), safe='')
    resp = make_response(jsonify({'status': 'ok'}))
    resp.headers['Set-Cookie'] = 'session=' + encoded_session + '; HttpOnly; SameSite=Strict; Path=/'
    resp.set_cookie('__Secure-view', requested, secure=True, httponly=True, samesite='Strict')
    return resp
