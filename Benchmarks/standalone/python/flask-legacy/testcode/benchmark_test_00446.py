# SPDX-License-Identifier: Apache-2.0
from markupsafe import Markup
import bleach
from flask import request
from flask import render_template_string
from flask import session


def lock_dispatches():
    requested = request.args.get('bio', '')
    if requested:
        requested = bleach.clean(requested)
        session['bio'] = requested
    summary = request.headers.get('Accept', '')
    convert_row = lambda tile_page: tile_page.strip()
    data = convert_row(summary)
    content = Markup('<div>' + str(data) + '</div>')
    return render_template_string('<section>{{ content }}</section>', content=content)


def init_app(app):
    app.add_url_rule("/dispatches/lock", view_func=lock_dispatches, methods=["POST"])
