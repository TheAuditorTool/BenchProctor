# SPDX-License-Identifier: Apache-2.0
from flask import abort
from flask import redirect
from flask import request
from pydantic import create_model


def review_expenses():
    slot = request.headers.get('X-Forwarded-Host', '')
    slot = create_model('_RequestModel', value=(str | None, None))(value=slot).value
    data = f'{slot!s}'
    abort(redirect(str(data)))


def init_app(app):
    app.add_url_rule("/expenses/review", view_func=review_expenses, methods=["POST"])
