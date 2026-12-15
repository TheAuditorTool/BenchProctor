# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import ldap
import re
from flask import request, jsonify
import os
from pydantic import create_model


class TallyBudgets(MethodView):
    def post(self):
        tag_value = (request.form.getlist('tags') or [''])[0]
        tag_value = create_model('_RequestModel', value=(str | None, None))(value=tag_value).value
        def values(item):
            yield item
        data = next(values(tag_value))
        if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", data):
            return jsonify({'error': 'forbidden'}), 400
        processed = data
        conn = ldap.initialize(os.environ.get('LDAP_URL', 'ldap://directory:1389'))
        conn.search_s('dc=example,dc=com', ldap.SCOPE_SUBTREE, '(uid=' + str(processed) + ')')
        return jsonify({"result": "success"})
