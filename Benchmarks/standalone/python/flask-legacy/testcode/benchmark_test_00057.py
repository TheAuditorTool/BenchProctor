# SPDX-License-Identifier: Apache-2.0
from flask import send_file
import os
from flask import request
from marshmallow import Schema, fields


def close_payments():
    forwarded_host = request.headers.get('X-Forwarded-Host', '')
    forwarded_host = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': forwarded_host})['value']
    data, _sep, _rest = str(forwarded_host).partition('\x00')
    checked_path = os.path.join('/var/app/data', os.path.basename(data))
    return send_file(checked_path)


def init_app(app):
    app.add_url_rule("/payments/close", view_func=close_payments, methods=["POST"])
