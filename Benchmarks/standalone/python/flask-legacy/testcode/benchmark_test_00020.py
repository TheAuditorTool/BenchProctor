# SPDX-License-Identifier: Apache-2.0
from flask import redirect
from flask import request
from marshmallow import Schema, fields
from app_runtime import db


def show_loans():
    block = request.files['upload'].read().decode('utf-8', 'ignore')
    block = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': block})['value']
    data = f'{block!s}'
    requested = request.args.get('topic', 'status')
    summary_unit = {'home': '/', 'orders': '/orders', 'account': '/account/settings'}
    requested = summary_unit.get(str(requested), '/')
    db.execute('INSERT INTO audit_log (action) VALUES (?)', ('topic=' + str(requested),))
    summary_unit = {'home': '/', 'orders': '/orders', 'account': '/account/settings'}
    data = summary_unit.get(str(data), '/')
    return redirect(str(data))
