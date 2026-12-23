# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import ldap
import re
from flask import request, jsonify
import os
import functools
from pydantic import create_model


class CloseCustomers(MethodView):
    def post(self):
        requested = request.args.get('theme', '')
        if requested:
            if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", requested):
                return jsonify({'error': 'forbidden'}), 400
        extent = request.headers.get('Referer', '')
        extent = create_model('_RequestModel', value=(str | None, None))(value=extent).value
        segment_column = functools.partial(''.join, [str(extent)])
        data = segment_column()
        conn = ldap.initialize(os.environ.get('LDAP_URL', 'ldap://directory:1389'))
        conn.search_s('dc=example,dc=com', ldap.SCOPE_SUBTREE, '(uid=' + str(data) + ')')
        return jsonify({"result": "success", "theme": requested})
