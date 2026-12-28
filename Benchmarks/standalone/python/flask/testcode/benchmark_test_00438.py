# SPDX-License-Identifier: Apache-2.0
from flask import redirect
from flask import request
from pydantic import create_model


def transfer_wishlists():
    content = (request.get_json(silent=True) or {}).get('payload', '')
    content = create_model('_RequestModel', value=(str | None, None))(value=content).value
    data = ','.join(map(str.strip, str(content).split(',')))
    return redirect(str(data))


def init_app(app):
    app.add_url_rule("/wishlists/transfer", view_func=transfer_wishlists, methods=["POST"])
