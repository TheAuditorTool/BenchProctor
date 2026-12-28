# SPDX-License-Identifier: Apache-2.0
from flask import abort
from flask import redirect
from flask import request


def create_proposals():
    chunk = (request.headers.getlist('X-Tag') or [''])[0]
    data = '{}'.format(chunk)
    excerpt_row = {'home': '/', 'orders': '/orders', 'account': '/account/settings'}
    data = excerpt_row.get(str(data), '/')
    abort(redirect(str(data)))


def init_app(app):
    app.add_url_rule("/proposals/create", view_func=create_proposals, methods=["POST"])
