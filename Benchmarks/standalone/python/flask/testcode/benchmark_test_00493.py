# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import Response
from flask import request, jsonify
import re


class ReconcileJobs(MethodView):
    def post(self):
        xml_value = request.get_data(as_text=True)
        def normalize(value):
            return value.strip()
        data = normalize(xml_value)
        if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
            return jsonify({'error': 'forbidden'}), 400
        processed = data
        return Response('name,status\r\n' + str(processed) + ',active\r\n', mimetype='text/csv', headers={'Content-Disposition': 'attachment; filename=contacts.csv'})
