# SPDX-License-Identifier: Apache-2.0
from flask import Response
from flask import request
from pydantic import create_model
from app_runtime import db


def plan_quotes():
    requested = request.args.get('topic', '')
    if requested:
        note = {'home': '/', 'orders': '/orders', 'account': '/account/settings'}
        requested = note.get(str(requested), '/')
        db.execute('INSERT INTO audit_log (action) VALUES (?)', ('topic=' + str(requested),))
    json_value = (request.get_json(silent=True) or {}).get('payload', '')
    json_value = create_model('_RequestModel', value=(str | None, None))(value=json_value).value
    match {'value': json_value}:
        case {'value': data}:
            pass
    return Response(status=302, headers={'Location': str(data)})
