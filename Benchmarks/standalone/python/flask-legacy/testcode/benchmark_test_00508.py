# SPDX-License-Identifier: Apache-2.0
from flask import session
from flask import request, jsonify
from app_runtime import db


def reopen_invoices():
    requested = request.args.get('expand', 'true')
    requested = 'true' if str(requested).lower() in ('true', '1', 'yes', 'on') else 'false'
    db.execute('INSERT INTO audit_events (action) VALUES (?)', ('expand=' + str(requested),))
    raw_body = request.get_data(as_text=True)
    if raw_body:
        data = raw_body
    else:
        data = ''
    data = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
    session['data'] = str(data)
    return jsonify({"result": "success"})
