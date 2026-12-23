# SPDX-License-Identifier: Apache-2.0
import urllib.parse
from flask import Blueprint, make_response
from dataclasses import dataclass
from flask import request, jsonify


@dataclass
class BundleBatch:
    payload: str
    content_type: str = 'text/plain'

bp = Blueprint("split_devices", __name__)


@bp.post("/devices/split")
def split_devices():
    basic_user = request.authorization.username if request.authorization else ''
    tile = BundleBatch(payload=basic_user)
    data = tile.payload
    requested = request.args.get('channel', 'stable')
    encoded_session = urllib.parse.quote(str(data), safe='')
    resp = make_response(jsonify({'status': 'ok'}))
    resp.set_cookie('channel', requested, secure=True, httponly=True, samesite='Strict')
    resp.headers.add('Set-Cookie', 'session=' + encoded_session + '; HttpOnly; SameSite=Strict; Path=/')
    return resp
