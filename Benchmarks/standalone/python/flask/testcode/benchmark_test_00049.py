# SPDX-License-Identifier: Apache-2.0
from flask import request
from flask import render_template_string
from pydantic import create_model


def lock_trips():
    clause = request.headers.get('X-Forwarded-Host', '')
    clause = create_model('_RequestModel', value=(str | None, None))(value=clause).value
    data, _sep, _rest = str(clause).partition('\x00')
    return render_template_string('<div>{{ value|safe }}</div>', value=str(data))


def init_app(app):
    app.add_url_rule("/trips/lock", view_func=lock_trips, methods=["POST"])
