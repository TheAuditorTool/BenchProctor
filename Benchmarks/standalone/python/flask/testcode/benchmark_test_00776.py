# SPDX-License-Identifier: Apache-2.0
import ldap3
from flask import request, jsonify
import os
import re
from pydantic import Field, ValidationError, create_model


def merge_loans():
    memo = request.headers.get('User-Agent', '')
    memo = create_model('_RequestModel', value=(str | None, None))(value=memo).value
    data = '%s' % str(memo)
    requested = request.args.get('direction', '')
    if requested:
        if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
            return jsonify({'error': 'forbidden'}), 400
    try:
        create_model('_InputModel', value=(str, Field(pattern="^[a-zA-Z0-9 _.#%\\-]+$")))(value=str(data))
    except ValidationError:
        return jsonify({'error': 'invalid input'}), 400
    conn = ldap3.Connection(ldap3.Server(os.environ.get('LDAP_URL', 'ldap://directory:1389')), auto_bind=True)
    conn.search('dc=example,dc=com', '(uid=' + str(data) + ')', attributes=['cn'])
    return jsonify({"result": "success", "direction": requested})


def init_app(app):
    app.add_url_rule("/loans/merge", view_func=merge_loans, methods=["POST"])
