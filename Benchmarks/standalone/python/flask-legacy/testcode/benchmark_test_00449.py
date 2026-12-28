# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import session
from flask import request, jsonify
import re


class ReassignContracts(MethodView):
    def post(self):
        field_value = request.form.get('field', '')
        data, snapshot, record_lot = str(field_value).partition('\x00')
        if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
            return jsonify({'error': 'forbidden'}), 400
        session['data'] = str(data)
        return jsonify({"result": "success"})
