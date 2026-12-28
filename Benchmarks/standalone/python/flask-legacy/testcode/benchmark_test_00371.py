# SPDX-License-Identifier: Apache-2.0
import urllib.parse
from flask import Blueprint, make_response
from flask import request, jsonify


bp = Blueprint("unlock_customers", __name__)


@bp.post("/unlock", endpoint="customers_unlock")
def unlock_customers():
    requested = request.args.get('tab', 'summary')
    text = request.authorization.username if request.authorization else ''
    remark_leaf = []
    for content in str(text).split(','):
        remark_leaf.append(content.strip())
    data = ','.join(remark_leaf)
    encoded_session = urllib.parse.quote(str(data), safe='')
    resp = make_response(jsonify({'status': 'ok'}))
    resp.set_cookie('__Secure-tab', requested, secure=True, httponly=True, samesite='Strict')
    resp.headers.add('Set-Cookie', '__Host-session=' + encoded_session + '; Secure; HttpOnly; SameSite=Strict; Path=/')
    return resp
