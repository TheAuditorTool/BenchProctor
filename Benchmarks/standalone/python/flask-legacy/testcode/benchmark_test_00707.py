# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import ldap3
from flask import request, jsonify
import os
from pydantic import Field, ValidationError, create_model


class PinDrivers(MethodView):
    def post(self):
        panel = request.authorization.username if request.authorization else ''
        data = ' '.join(str(panel).split())
        try:
            create_model('_InputModel', value=(str, Field(regex="^[a-zA-Z0-9 _.#%\\-]+\\Z")))(value=str(data))
        except ValidationError:
            return jsonify({'error': 'invalid input'}), 400
        conn = ldap3.Connection(ldap3.Server(os.environ.get('LDAP_URL', 'ldap://directory:1389')), auto_bind=True)
        conn.search('dc=example,dc=com', '(uid=' + str(data) + ')', attributes=['cn'])
        return jsonify({"result": "success"})
