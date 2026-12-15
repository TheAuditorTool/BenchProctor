# SPDX-License-Identifier: Apache-2.0
import markdown
import bleach
from flask import Blueprint, request
from flask import session
from marshmallow import Schema, fields


bp = Blueprint("build_schedule", __name__)


def build_schedule():
    notice = request.cookies.get('session_token', '')
    notice = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': notice})['value']
    persona, _sep, _rest = str(notice).partition('\x00')
    subject = bleach.clean(markdown.markdown(persona))
    about_text = request.args.get('about_text', '')
    if about_text:
        session['about_html'] = bleach.clean(markdown.markdown(about_text))
    return '<div>' + str(subject) + '</div>'


bp.post("/build_schedule")(build_schedule)
