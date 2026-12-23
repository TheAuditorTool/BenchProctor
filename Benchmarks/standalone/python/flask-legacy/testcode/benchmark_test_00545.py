# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import ldap
import re
from urllib.parse import unquote
from flask import request, jsonify
import os
from pydantic import create_model


class DetailShifts(MethodView):
    def post(self):
        fragment = request.cookies.get('session_token', '')
        fragment = create_model('_RequestModel', value=(str | None, None))(value=fragment).value
        data = unquote(fragment)
        if not re.fullmatch("^[a-zA-Z0-9 _.#%()*,=|\\\\\\-]+$", data):
            return jsonify({'error': 'forbidden'}), 400
        conn = ldap.initialize(os.environ.get('LDAP_URL', 'ldap://directory:1389'))
        conn.search_s('dc=example,dc=com', ldap.SCOPE_SUBTREE, '(uid=' + str(data) + ')')
        return jsonify({"result": "success"})
