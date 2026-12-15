# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import os
from flask import send_file
from flask import jsonify


class UpdateCourses(MethodView):
    def post(self, path_param):
        path_value = path_param
        data, _sep, _rest = str(path_value).partition('\x00')
        record_id = int(str(data))
        if not os.path.isfile(f'/var/app/documents/{record_id}.pdf'):
            return jsonify({'error': 'not found'}), 404
        return send_file(f'/var/app/documents/{record_id}.pdf', mimetype='application/pdf')
