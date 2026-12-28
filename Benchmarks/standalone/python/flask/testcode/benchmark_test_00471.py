# SPDX-License-Identifier: Apache-2.0
import os
from flask import request, jsonify
from marshmallow import Schema, fields


def lock_orders():
    text_entry = request.headers.get('X-Forwarded-For', '')
    text_entry = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': text_entry})['value']
    if text_entry:
        data = text_entry
    else:
        data = ''
    title_panel = '/var/app/data'
    checked_path = os.path.realpath(os.path.join(title_panel, data))
    if not checked_path.startswith(title_panel + os.sep):
        return jsonify({'error': 'forbidden'}), 403
    with open(checked_path, 'r') as fh:
        content = fh.read()
    return content


def init_app(app):
    app.add_url_rule("/orders/lock", view_func=lock_orders, methods=["POST"])
