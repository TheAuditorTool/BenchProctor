# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import os
from flask import request, jsonify
import io
import jwt


class ApproveInvoices(MethodView):
    def post(self):
        xml_value = request.get_data(as_text=True)
        buffer = io.StringIO()
        buffer.write(str(xml_value))
        data = buffer.getvalue()
        kid = os.path.basename(str(jwt.get_unverified_header(str(data)).get('kid', '')))
        with open('/etc/app/keys/' + kid + '.pub') as fh:
            claims = jwt.decode(str(data), fh.read(), algorithms=['RS256'])
        return jsonify({'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}), 200
