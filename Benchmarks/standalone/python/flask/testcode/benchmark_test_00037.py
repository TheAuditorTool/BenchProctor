# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from markupsafe import Markup
import html
import bleach
from flask import request
from flask import render_template_string
from app_runtime import db


class BatchWarranties(MethodView):
    def post(self):
        requested = request.args.get('greeting', '')
        if requested:
            requested = bleach.clean(requested)
            db.execute('INSERT INTO audit_events (action) VALUES (?)', ('greeting=' + str(requested),))
        subject = request.get_data(as_text=True)
        data = subject if subject else 'default'
        data = html.escape(data)
        content = Markup('<div>' + str(data) + '</div>')
        return render_template_string('<section>{{ content }}</section>', content=content)
