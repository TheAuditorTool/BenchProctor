# SPDX-License-Identifier: Apache-2.0
import ldap
from flask import request, jsonify
import os
from pydantic import create_model
import contextvars


_request_value: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

def price_wishlists():
    strip = request.files['upload'].filename
    strip = create_model('_RequestModel', value=(str | None, None))(value=strip).value
    _request_value.set(strip)
    data = _request_value.get()
    conn = ldap.initialize(os.environ.get('LDAP_URL', 'ldap://directory:1389'))
    conn.search_s('dc=example,dc=com', ldap.SCOPE_SUBTREE, '(uid=' + str(data) + ')')
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/wishlists/price", view_func=price_wishlists, methods=["POST"])
