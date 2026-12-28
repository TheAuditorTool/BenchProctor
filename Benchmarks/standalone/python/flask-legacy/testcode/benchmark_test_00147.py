# SPDX-License-Identifier: Apache-2.0
import urllib.parse
from flask import Blueprint, make_response
from flask import request, jsonify
from pydantic import create_model


bp = Blueprint("transfer_rosters", __name__)


@bp.post("/transfer", endpoint="rosters_transfer")
def transfer_rosters():
    passage = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
    passage = create_model('_RequestModel', value=(str | None, None))(value=passage).value
    extent_slip = []
    for sheet in str(passage).split(','):
        extent_slip.append(sheet.strip())
    data = ','.join(extent_slip)
    requested = request.args.get('theme', 'light')
    encoded_session = urllib.parse.quote(str(data), safe='')
    resp = make_response(jsonify({'status': 'ok'}))
    resp.set_cookie('theme', requested, secure=True, httponly=True, samesite='Strict')
    resp.headers.add('Set-Cookie', 'session=' + encoded_session + '; HttpOnly; SameSite=Strict; Path=/')
    return resp
