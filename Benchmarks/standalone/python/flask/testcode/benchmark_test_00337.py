# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import ldap
from flask import request, jsonify
import os
import re
from pydantic import create_model


class SubmitQuotes(MethodView):
    def post(self):
        block = request.headers.get('Referer', '')
        block = create_model('_RequestModel', value=(str | None, None))(value=block).value
        if not re.fullmatch("^(asc|desc|name|created)$", str(block)):
            return jsonify({'error': 'forbidden'}), 400
        conn = ldap.initialize(os.environ.get('LDAP_URL', 'ldap://directory:1389'))
        conn.search_s('dc=example,dc=com', ldap.SCOPE_SUBTREE, '(uid=' + str(block) + ')')
        return jsonify({"result": "success"})
