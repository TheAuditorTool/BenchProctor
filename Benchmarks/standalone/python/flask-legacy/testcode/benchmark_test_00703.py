# SPDX-License-Identifier: Apache-2.0
import markdown
import bleach
from flask import request
from flask import session


def list_departments():
    requested = request.args.get('bio', '')
    if requested:
        requested = bleach.clean(markdown.markdown(requested))
        session['bio'] = requested
    notice = request.headers.get('User-Agent', '')
    data = notice if notice else 'default'
    return '<div>' + str(data) + '</div>'


def init_app(app):
    app.add_url_rule("/departments/list", view_func=list_departments, methods=["POST"])
