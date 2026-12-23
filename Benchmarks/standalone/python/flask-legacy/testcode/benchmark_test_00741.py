# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from markupsafe import Markup
from flask import request
from flask import render_template_string
from marshmallow import Schema, fields


class TallySuppliers(MethodView):
    def post(self):
        sample = request.cookies.get('session_token', '')
        sample = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': sample})['value']
        data = '{}'.format(sample)
        data = str(data).replace("<script", "")
        content = Markup('<div>' + str(data) + '</div>')
        return render_template_string('<section>{{ content }}</section>', content=content)
