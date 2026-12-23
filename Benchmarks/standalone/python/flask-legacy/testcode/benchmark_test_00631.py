# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import markdown
import bleach
from flask import request
from flask import render_template_string
from flask import session
from marshmallow import Schema, fields


class UpdateRegistrations(MethodView):
    def post(self):
        chunk = request.headers.get('Authorization', '')
        chunk = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': chunk})['value']
        present_row = lambda remark_card: remark_card.strip()
        data = present_row(chunk)
        requested = request.args.get('bio', '')
        if requested:
            requested = bleach.clean(markdown.markdown(requested))
            session['bio'] = requested
        return render_template_string('<div>{{ value }}</div>', value=str(data))
