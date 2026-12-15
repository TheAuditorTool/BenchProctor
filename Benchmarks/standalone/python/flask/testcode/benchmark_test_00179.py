# SPDX-License-Identifier: Apache-2.0
import urllib.parse
from flask import Blueprint, make_response
from flask import request, jsonify


bp = Blueprint("list_bids", __name__)


@bp.post("/list", endpoint="bids_list")
def list_bids():
    tag_header = (request.headers.getlist('X-Tag') or [''])[0]
    options = {'value': '', 'mode': 'plain'} | {'value': tag_header}
    data = options['value']
    encoded_session = urllib.parse.quote(str(data), safe='')
    resp = make_response(jsonify({'status': 'ok'}))
    resp.headers.add('Set-Cookie', '__Host-session=' + encoded_session + '; Secure; HttpOnly; SameSite=Strict; Path=/')
    return resp
