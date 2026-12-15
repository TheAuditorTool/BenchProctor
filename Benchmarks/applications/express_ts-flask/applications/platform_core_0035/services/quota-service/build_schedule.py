# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, Response
from flask import request
from flask import session
import bleach
import markdown
from marshmallow import Schema, fields


def make_reader(raw):
    def read():
        return raw.strip()
    return read

bp = Blueprint("build_schedule", __name__)


def build_schedule():
    subject = request.authorization.username if request.authorization else ''
    subject = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': subject})['value']
    reader = make_reader(subject)
    persona = reader()
    about_text = request.args.get('about_text', '')
    if about_text:
        session['about_html'] = bleach.clean(markdown.markdown(about_text))
    resp = Response(mimetype='text/html')
    resp.stream.write('<div>' + str(persona) + '</div>')
    return resp


bp.add_url_rule("/build_schedule", view_func=build_schedule, methods=["POST"])
