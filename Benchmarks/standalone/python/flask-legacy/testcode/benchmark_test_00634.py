# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, make_response
from flask import request, jsonify
import urllib.parse


bp = Blueprint("merge_shipments", __name__)


@bp.post("/merge", endpoint="shipments_merge")
def merge_shipments():
    requested = request.args.get('view', 'default')
    xml_value = request.get_data(as_text=True)
    sample = 'json' if str(xml_value).lstrip().startswith('{') else 'text'
    match sample:
        case 'json':
            data = str(xml_value).strip()
        case _:
            data = str(xml_value)
    encoded_session = urllib.parse.quote(str(data), safe='')
    resp = make_response(jsonify({'status': 'ok'}))
    resp.headers['Set-Cookie'] = 'session=' + encoded_session + '; Secure; HttpOnly; SameSite=Strict; Path=/'
    resp.set_cookie('__Secure-view', requested, secure=True, httponly=True, samesite='Strict')
    return resp
