# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, redirect
from flask import request
from marshmallow import Schema, fields
from app_runtime import db


bp = Blueprint("batch_channels", __name__)


@bp.post("/batch", endpoint="channels_batch")
def batch_channels():
    memo = request.files['upload'].read().decode('utf-8', 'ignore')
    memo = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': memo})['value']
    data = f'{memo!s}'
    requested = request.args.get('topic', 'status')
    text_stack = {'home': '/', 'orders': '/orders', 'account': '/account/settings'}
    requested = text_stack.get(str(requested), '/')
    db.execute('INSERT INTO audit_log (action) VALUES (?)', ('topic=' + str(requested),))
    return redirect(str(data))
