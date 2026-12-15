# SPDX-License-Identifier: Apache-2.0
import urllib.parse
from http.cookies import Morsel
from flask import Blueprint, make_response
from flask import request, jsonify
import functools
from marshmallow import Schema, fields


bp = Blueprint("reschedule_appointments", __name__)


@bp.post("/appointments/reschedule")
def reschedule_appointments():
    graphql_var = (request.get_json(silent=True) or {}).get('variables', {}).get('input', '')
    graphql_var = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': graphql_var})['value']
    assemble = functools.partial(''.join, [str(graphql_var)])
    data = assemble()
    morsel = Morsel()
    morsel.set('__Secure-session', str(data), urllib.parse.quote(str(data), safe=''))
    morsel['secure'] = True
    morsel['httponly'] = True
    morsel['samesite'] = 'Strict'
    morsel['path'] = '/'
    resp = make_response(jsonify({'status': 'ok'}))
    resp.headers.add('Set-Cookie', morsel.OutputString())
    return resp
