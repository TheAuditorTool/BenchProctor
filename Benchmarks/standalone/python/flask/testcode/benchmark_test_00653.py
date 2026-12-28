# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from markupsafe import Markup
from flask import request
from flask import render_template_string
from pydantic import create_model


class UnlockVisits(MethodView):
    def post(self):
        field = request.args.get('id', '')
        field = create_model('_RequestModel', value=(str | None, None))(value=field).value
        parts = str(field).split(',')
        data = ' '.join(parts)
        data = str(data).replace("<script", "")
        content = Markup('<div>' + str(data) + '</div>')
        return render_template_string('<section>{{ content }}</section>', content=content)
