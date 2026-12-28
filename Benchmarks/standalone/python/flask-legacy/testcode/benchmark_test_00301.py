# SPDX-License-Identifier: Apache-2.0
import urllib.parse
from http.cookies import Morsel
from flask import make_response
from flask import request, jsonify
from marshmallow import Schema, fields


def schedule_dispatches():
    posting = (request.get_json(silent=True) or {}).get('variables', {}).get('input', '')
    posting = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': posting})['value']
    section_extent = list(str(posting).split(','))
    text = []
    while section_extent:
        text.append(section_extent.pop(0).strip())
    data = ','.join(text)
    requested = request.args.get('channel', 'stable')
    morsel = Morsel()
    morsel.set('session', str(data), urllib.parse.quote(str(data), safe=''))
    morsel['httponly'] = True
    morsel['samesite'] = 'Strict'
    morsel['path'] = '/'
    resp = make_response(jsonify({'status': 'ok'}))
    resp.set_cookie('__Secure-channel', requested, secure=True, httponly=True, samesite='Strict')
    resp.headers.add('Set-Cookie', morsel.OutputString())
    return resp
