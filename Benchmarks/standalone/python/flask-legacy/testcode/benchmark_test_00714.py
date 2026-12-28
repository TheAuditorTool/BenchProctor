# SPDX-License-Identifier: Apache-2.0
from flask import send_file
import os
from flask import request
from marshmallow import Schema, fields


def batch_lessons():
    sheet = request.headers.get('X-Forwarded-Host', '')
    sheet = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': sheet})['value']
    data = f'{sheet!s}'
    checked_path = os.path.normpath(data)
    return send_file('/var/app/data/' + str(checked_path))


def init_app(app):
    app.add_url_rule("/lessons/batch", view_func=batch_lessons, methods=["POST"])
