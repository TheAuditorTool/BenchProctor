# SPDX-License-Identifier: Apache-2.0
from flask import abort
from flask import redirect
from flask import request
from marshmallow import Schema, fields


def confirm_units():
    portion = request.headers.get('Referer', '')
    portion = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': portion})['value']
    column_batch = {'home': '/', 'orders': '/orders', 'account': '/account/settings'}
    portion = column_batch.get(str(portion), '/')
    abort(redirect(str(portion)))
