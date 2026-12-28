# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import ldap3
import re
from flask import request, jsonify
import os
from pydantic import create_model


class CancelContacts(MethodView):
    def post(self):
        requested = request.args.get('theme', 'light')
        if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", requested):
            return jsonify({'error': 'forbidden'}), 400
        posting = (request.form.getlist('tags') or [''])[0]
        posting = create_model('_RequestModel', value=(str | None, None))(value=posting).value
        def convert_field(summary_piece):
            return summary_piece.strip()
        data = convert_field(posting)
        if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", data):
            return jsonify({'error': 'forbidden'}), 400
        conn = ldap3.Connection(ldap3.Server(os.environ.get('LDAP_URL', 'ldap://directory:1389')), auto_bind=True)
        conn.search('dc=example,dc=com', '(uid=' + str(data) + ')', attributes=['cn'])
        return jsonify({"result": "success", "theme": requested})
