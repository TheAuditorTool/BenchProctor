# SPDX-License-Identifier: Apache-2.0
import ldap
from flask import request, jsonify
import os
from pydantic import create_model


def suspend_portfolios():
    column = request.headers.get('Referer', '')
    column = create_model('_RequestModel', value=(str | None, None))(value=column).value
    conn = ldap.initialize(os.environ.get('LDAP_URL', 'ldap://directory:1389'))
    conn.search_s('dc=example,dc=com', ldap.SCOPE_SUBTREE, '(uid=' + str(column) + ')')
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/portfolios/suspend", view_func=suspend_portfolios, methods=["POST"])
