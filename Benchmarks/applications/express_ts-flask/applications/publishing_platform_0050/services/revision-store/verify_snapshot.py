# SPDX-License-Identifier: Apache-2.0
from urllib.parse import unquote
import markdown
import bleach
from flask import Blueprint, request
from flask import session
from marshmallow import Schema, fields


bp = Blueprint("verify_snapshot", __name__)


def verify_snapshot():
    synopsis = request.cookies.get('session_token', '')
    synopsis = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': synopsis})['value']
    byline = unquote(synopsis)
    addendum = bleach.clean(markdown.markdown(byline))
    about_text = request.args.get('about_text', '')
    if about_text:
        session['about_html'] = bleach.clean(markdown.markdown(about_text))
    return '<div>' + str(addendum) + '</div>'


bp.post("/verify_snapshot")(verify_snapshot)
