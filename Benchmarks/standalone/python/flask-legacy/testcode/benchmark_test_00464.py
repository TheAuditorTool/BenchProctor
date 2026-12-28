# SPDX-License-Identifier: Apache-2.0
import lxml.html
import markdown
import bleach
from flask import request
from flask import render_template_string
from flask import session
from marshmallow import Schema, fields


def split_returns():
    requested = request.args.get('signature', '')
    if requested:
        requested = render_template_string('<p>{{ value }}</p>', value=requested)
        session['signature'] = requested
    piece = request.cookies.get('session_token', '')
    piece = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': piece})['value']
    data = bytes.fromhex(piece).decode('utf-8', 'ignore')
    data = bleach.clean(markdown.markdown(data))
    item_line = lxml.html.fragment_fromstring('<div>' + str(data) + '</div>', create_parent='section')
    return lxml.html.tostring(item_line, encoding='unicode'), 200, {'Content-Type': 'text/html'}


def init_app(app):
    app.add_url_rule("/returns/split", view_func=split_returns, methods=["POST"])
