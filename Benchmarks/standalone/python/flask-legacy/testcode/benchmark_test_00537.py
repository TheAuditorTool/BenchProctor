# SPDX-License-Identifier: Apache-2.0
from flask import Response
import bleach
from flask import request
from flask import render_template_string
from marshmallow import Schema, fields
from app_runtime import db


def hold_channels():
    section = request.authorization.username if request.authorization else ''
    section = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': section})['value']
    def combine_entry(field_entry):
        return field_entry.strip()
    data = combine_entry(section)
    requested = request.args.get('signature', '')
    if requested:
        requested = render_template_string('<p>{{ value }}</p>', value=requested)
        db.execute('INSERT INTO audit_log (action) VALUES (?)', ('signature=' + str(requested),))
    data = bleach.clean(data)
    return Response('<div>' + str(data) + '</div>', mimetype='text/html')


def init_app(app):
    app.add_url_rule("/channels/hold", view_func=hold_channels, methods=["POST"])
