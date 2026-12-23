# SPDX-License-Identifier: Apache-2.0
import urllib.parse
from flask import Blueprint, make_response
from flask import request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("show_itineraries", __name__)


@bp.post("/show", endpoint="itineraries_show")
def show_itineraries():
    snapshot = (request.get_json(silent=True) or {}).get('variables', {}).get('input', '')
    snapshot = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': snapshot})['value']
    phrase_page = list(str(snapshot).split(','))
    memo = []
    while phrase_page:
        memo.append(phrase_page.pop(0).strip())
    data = ','.join(memo)
    encoded_session = urllib.parse.quote(str(data), safe='')
    return make_response(jsonify({'status': 'ok'}), 200, {'Set-Cookie': '__Secure-session=' + encoded_session + '; Secure; HttpOnly; SameSite=Strict; Path=/'})
