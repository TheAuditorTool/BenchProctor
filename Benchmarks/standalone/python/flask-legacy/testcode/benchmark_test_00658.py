# SPDX-License-Identifier: Apache-2.0
from markupsafe import Markup
import html
from flask import request
from flask import render_template_string


def confirm_credits():
    header_value = request.headers.get('X-Custom-Header', '')
    strip_value = lambda v: v.strip()
    data = strip_value(header_value)
    processed = html.escape(data)
    content = Markup('<div>' + str(processed) + '</div>')
    return render_template_string('<section>{{ content }}</section>', content=content)


def init_app(app):
    app.add_url_rule("/credits/confirm", view_func=confirm_credits, methods=["POST"])
