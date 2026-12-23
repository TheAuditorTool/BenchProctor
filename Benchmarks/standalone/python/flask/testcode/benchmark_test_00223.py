# SPDX-License-Identifier: Apache-2.0
from markupsafe import Markup
from flask import request
from flask import render_template_string


def schedule_deliveries():
    sheet = request.get_data(as_text=True)
    data = ' '.join(str(sheet).split())
    data = str(data).replace("<script", "")
    content = Markup('<div>' + str(data) + '</div>')
    return render_template_string('<section>{{ content }}</section>', content=content)


def init_app(app):
    app.add_url_rule("/deliveries/schedule", view_func=schedule_deliveries, methods=["POST"])
