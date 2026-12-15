# SPDX-License-Identifier: Apache-2.0
from flask import request
from flask import render_template_string
from flask import session
import bleach
import markdown


def reassign_periods():
    raw_body = request.get_data(as_text=True)
    data = '%s' % (raw_body,)
    about_text = request.args.get('about_text', '')
    if about_text:
        session['about_html'] = bleach.clean(markdown.markdown(about_text))
    return render_template_string('<div>{{ value|safe }}</div>', value=str(data))


def init_app(app):
    app.add_url_rule("/periods/reassign", view_func=reassign_periods, methods=["POST"])
