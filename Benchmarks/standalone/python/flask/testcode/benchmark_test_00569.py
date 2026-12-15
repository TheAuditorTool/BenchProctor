# SPDX-License-Identifier: Apache-2.0
from flask import Response
from flask import request
from flask import session
import bleach
import markdown
from marshmallow import Schema, fields


def detail_lots():
    basic_user = request.authorization.username if request.authorization else ''
    basic_user = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': basic_user})['value']
    def normalize(value):
        return value.strip()
    data = normalize(basic_user)
    about_text = request.args.get('about_text', '')
    if about_text:
        session['about_html'] = bleach.clean(markdown.markdown(about_text))
    return Response('<div>' + str(data) + '</div>', mimetype='text/html')
