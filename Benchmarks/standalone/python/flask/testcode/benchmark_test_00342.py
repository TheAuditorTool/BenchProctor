# SPDX-License-Identifier: Apache-2.0
import ldap
from flask import request, jsonify
import os
from pydantic import Field, ValidationError, create_model


def summarize_bids():
    content = request.authorization.username if request.authorization else ''
    match {'value': content}:
        case {'value': data}:
            pass
    try:
        create_model('_InputModel', value=(str, Field(pattern="^[a-zA-Z0-9 _.#%\\-]+$")))(value=str(data))
    except ValidationError:
        return jsonify({'error': 'invalid input'}), 400
    conn = ldap.initialize(os.environ.get('LDAP_URL', 'ldap://directory:1389'))
    conn.search_s('dc=example,dc=com', ldap.SCOPE_SUBTREE, '(uid=' + str(data) + ')')
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/bids/summarize", view_func=summarize_bids, methods=["POST"])
