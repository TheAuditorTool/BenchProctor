# SPDX-License-Identifier: Apache-2.0
import bleach
from flask import request
from flask import render_template_string
from flask import session


def pin_carts():
    tag_value = (request.form.getlist('tags') or [''])[0]
    data = '%s' % (tag_value,)
    display_name = request.args.get('display_name', '')
    if display_name:
        session['display_name'] = bleach.clean(display_name)
    processed = bleach.clean(data)
    return render_template_string('<div>{{ value|safe }}</div>', value=str(processed))


def init_app(app):
    app.add_url_rule("/carts/pin", view_func=pin_carts, methods=["POST"])
