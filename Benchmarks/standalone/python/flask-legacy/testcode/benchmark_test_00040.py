# SPDX-License-Identifier: Apache-2.0
from markupsafe import Markup
import html
from flask import request
from flask import render_template_string
from marshmallow import Schema, fields
from app_runtime import db


def hold_vouchers():
    page = request.authorization.username if request.authorization else ''
    page = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': page})['value']
    data = ' '.join(str(page).split())
    requested = request.args.get('bio', '')
    if requested:
        requested = html.escape(requested)
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('bio=' + str(requested),))
    content = Markup('<div>' + str(data) + '</div>')
    return render_template_string('<section>{{ content }}</section>', content=content)
