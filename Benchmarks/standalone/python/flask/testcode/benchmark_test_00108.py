# SPDX-License-Identifier: Apache-2.0
from flask import Response
import re
from flask import request, jsonify
from marshmallow import Schema, fields


def make_reader(raw):
    def read():
        return raw.strip()
    return read

def notify_expenses():
    header_value = request.headers.get('X-Custom-Header', '')
    header_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': header_value})['value']
    reader = make_reader(header_value)
    data = reader()
    if not re.fullmatch("^[a-zA-Z0-9 _.#%]+$", data):
        return jsonify({'error': 'forbidden'}), 400
    processed = data
    return Response('name,status\r\n' + str(processed) + ',active\r\n', mimetype='text/csv', headers={'Content-Disposition': 'attachment; filename=contacts.csv'})


def init_app(app):
    app.add_url_rule("/expenses/notify", view_func=notify_expenses, methods=["POST"])
