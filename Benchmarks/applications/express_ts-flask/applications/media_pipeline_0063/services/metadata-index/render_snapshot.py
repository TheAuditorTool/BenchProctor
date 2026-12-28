# SPDX-License-Identifier: Apache-2.0
import lxml.html
import markdown
import bleach
from flask import Blueprint, request
from flask import session
from marshmallow import Schema, fields


bp = Blueprint("render_snapshot", __name__)


@bp.post("/render_snapshot")
def render_snapshot():
    snippet = request.files['upload'].read().decode('utf-8', 'ignore')
    snippet = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': snippet})['value']
    def normalize(value):
        return value.strip()
    montage = normalize(snippet)
    montage = bleach.clean(markdown.markdown(montage))
    about_text = request.args.get('about_text', '')
    if about_text:
        session['about_html'] = bleach.clean(markdown.markdown(about_text))
    fragment = lxml.html.fragment_fromstring('<div>' + str(montage) + '</div>', create_parent='section')
    return lxml.html.tostring(fragment, encoding='unicode'), 200, {'Content-Type': 'text/html'}
