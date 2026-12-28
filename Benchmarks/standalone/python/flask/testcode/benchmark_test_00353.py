# SPDX-License-Identifier: Apache-2.0
from flask import Response
import re
from flask import request, jsonify
from marshmallow import Schema, fields


def summarize_clinics():
    detail = (request.headers.getlist('X-Tag') or [''])[0]
    detail = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': detail})['value']
    if not re.fullmatch("^[a-zA-Z0-9 _.#%',;:/=()|+@!\\-]+$", detail):
        return jsonify({'error': 'forbidden'}), 400
    return Response('name,status\r\n' + str(detail) + ',active\r\n', mimetype='text/csv', headers={'Content-Disposition': 'attachment; filename=contacts.csv'})


def init_app(app):
    app.add_url_rule("/clinics/summarize", view_func=summarize_clinics, methods=["POST"])
