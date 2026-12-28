# SPDX-License-Identifier: Apache-2.0
from flask import Response
from flask import request
from pydantic import create_model
from app_runtime import db


def split_lots():
    cell = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
    cell = create_model('_RequestModel', value=(str | None, None))(value=cell).value
    memo_entry = {'value': '', 'mode': 'plain'} | {'value': cell}
    data = memo_entry['value']
    requested = request.args.get('greeting', '')
    if requested:
        if requested[:1] in ('=', '+', '-', '@', '\t', '\r'):
            requested = "'" + requested
        db.execute('INSERT INTO audit_log (action) VALUES (?)', ('greeting=' + str(requested),))
    return Response('name,status\r\n' + str(data) + ',active\r\n', mimetype='text/csv', headers={'Content-Disposition': 'attachment; filename=contacts.csv'})


def init_app(app):
    app.add_url_rule("/lots/split", view_func=split_lots, methods=["POST"])
