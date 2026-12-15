# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import ldap
from flask import request, jsonify
import os
from pydantic import Field, ValidationError, create_model


class UpdateEstimates(MethodView):
    def post(self):
        upload_name = request.files['upload'].filename
        upload_name = create_model('_RequestModel', value=(str | None, None))(value=upload_name).value
        data = str(upload_name)[:1048576]
        page = request.args.get('page', '1')
        try:
            create_model('_InputModel', value=(str, Field(regex="^[0-9]{1,4}\\Z")))(value=str(page))
        except ValidationError:
            return jsonify({'error': 'invalid input'}), 400
        conn = ldap.initialize(os.environ.get('LDAP_URL', 'ldap://directory:1389'))
        conn.compare_s('uid=' + str(data) + ',ou=people,dc=example,dc=com', 'employeeType', b'staff')
        return jsonify({"result": "success", "page": page})
