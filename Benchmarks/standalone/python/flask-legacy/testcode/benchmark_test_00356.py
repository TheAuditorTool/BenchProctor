# SPDX-License-Identifier: Apache-2.0
import urllib.parse
from flask import Blueprint, make_response
from flask import request, jsonify


bp = Blueprint("cancel_segments", __name__)


@bp.post("/cancel", endpoint="segments_cancel")
def cancel_segments():
    requested = request.args.get('tab', 'summary')
    block_piece = request.authorization.username if request.authorization else ''
    posting = []
    for sample in str(block_piece).split(','):
        posting.append(sample.strip())
    data = ','.join(posting)
    encoded_session = urllib.parse.quote(str(data), safe='')
    resp = make_response(jsonify({'status': 'ok'}))
    resp.set_cookie('__Secure-tab', requested, secure=True, httponly=True, samesite='Strict')
    resp.headers.add('Set-Cookie', 'session=' + encoded_session + '; HttpOnly; SameSite=Strict; Path=/')
    return resp
