# SPDX-License-Identifier: Apache-2.0
import ldap
import re
from urllib.parse import unquote
from flask import request, jsonify
import os
from pydantic import create_model


def tally_reviews():
    listing = request.cookies.get('session_token', '')
    listing = create_model('_RequestModel', value=(str | None, None))(value=listing).value
    data = unquote(listing)
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", data):
        return jsonify({'error': 'forbidden'}), 400
    conn = ldap.initialize(os.environ.get('LDAP_URL', 'ldap://directory:1389'))
    conn.search_s('dc=example,dc=com', ldap.SCOPE_SUBTREE, '(uid=' + str(data) + ')')
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/reviews/tally", view_func=tally_reviews, methods=["POST"])
