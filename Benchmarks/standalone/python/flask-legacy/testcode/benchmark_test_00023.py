# SPDX-License-Identifier: Apache-2.0
import urllib.parse
from http.cookies import Morsel
from flask import Blueprint, make_response
from flask import request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("close_surveys", __name__)


@bp.post("/close", endpoint="surveys_close")
def close_surveys():
    sample = (request.get_json(silent=True) or {}).get('variables', {}).get('input', '')
    sample = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': sample})['value']
    topic_group = list(str(sample).split(','))
    posting = []
    while topic_group:
        posting.append(topic_group.pop(0).strip())
    data = ','.join(posting)
    requested = request.args.get('channel', 'stable')
    morsel = Morsel()
    morsel.set('__Host-session', str(data), urllib.parse.quote(str(data), safe=''))
    morsel['secure'] = True
    morsel['httponly'] = True
    morsel['samesite'] = 'Strict'
    morsel['path'] = '/'
    resp = make_response(jsonify({'status': 'ok'}))
    resp.set_cookie('__Secure-channel', requested, secure=True, httponly=True, samesite='Strict')
    resp.headers.add('Set-Cookie', morsel.OutputString())
    return resp
