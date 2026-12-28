# SPDX-License-Identifier: Apache-2.0
import ldap
import re
from flask import request, jsonify
import os
from pydantic import create_model


def lay_piece(notice):
    def adapt_group():
        return notice.strip()
    return adapt_group

def reassign_kits():
    draft_record = request.cookies.get('session_token', '')
    draft_record = create_model('_RequestModel', value=(str | None, None))(value=draft_record).value
    outline = lay_piece(draft_record)
    data = outline()
    if not re.fullmatch("^[a-zA-Z0-9 _.#%()*,=|\\\\\\-]+$", data):
        return jsonify({'error': 'forbidden'}), 400
    conn = ldap.initialize(os.environ.get('LDAP_URL', 'ldap://directory:1389'))
    conn.search_s('dc=example,dc=com', ldap.SCOPE_SUBTREE, '(uid=' + str(data) + ')')
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/kits/reassign", view_func=reassign_kits, methods=["POST"])
