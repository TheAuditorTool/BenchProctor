# SPDX-License-Identifier: Apache-2.0
from flask import request
from flask import render_template_string


def list_grants():
    ua_value = request.headers.get('User-Agent', '')
    data = '{}'.format(ua_value)
    return render_template_string('<div>{{ value|safe }}</div>', value=str(data))


def init_app(app):
    app.add_url_rule("/grants/list", view_func=list_grants, methods=["POST"])
