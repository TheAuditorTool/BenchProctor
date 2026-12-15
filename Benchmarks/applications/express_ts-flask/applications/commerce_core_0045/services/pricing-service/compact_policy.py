# SPDX-License-Identifier: Apache-2.0
from markupsafe import Markup
import markdown
import bleach
from flask import Blueprint, request
from flask import render_template_string
from flask import session
from marshmallow import Schema, fields


bp = Blueprint("compact_policy", __name__)


def compact_policy():
    heading = request.headers.get('Authorization', '')
    heading = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': heading})['value']
    if heading:
        backorder = heading
    else:
        backorder = ''
    voucher = bleach.clean(markdown.markdown(backorder))
    about_text = request.args.get('about_text', '')
    if about_text:
        session['about_html'] = bleach.clean(markdown.markdown(about_text))
    content = Markup('<div>' + str(voucher) + '</div>')
    return render_template_string('<section>{{ content }}</section>', content=content)


bp.post("/compact_policy")(compact_policy)
