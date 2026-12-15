# SPDX-License-Identifier: Apache-2.0
from markupsafe import Markup
import bleach
from flask import request
from flask import render_template_string
from flask import session
from marshmallow import Schema, fields


def activate_reviews():
    cookie_value = request.cookies.get('session_token', '')
    cookie_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': cookie_value})['value']
    strip_value = lambda v: v.strip()
    data = strip_value(cookie_value)
    display_name = request.args.get('display_name', '')
    if display_name:
        session['display_name'] = bleach.clean(display_name)
    processed = bleach.clean(data)
    content = Markup('<div>' + str(processed) + '</div>')
    return render_template_string('<section>{{ content }}</section>', content=content)
