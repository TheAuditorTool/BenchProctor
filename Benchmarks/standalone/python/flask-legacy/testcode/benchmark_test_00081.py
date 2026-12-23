# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import jsonify
from app_runtime import db


class ApproveCourses(MethodView):
    def post(self, path_param):
        path_value = path_param
        block = str(path_value).split(',')
        data = ' '.join(block)
        changed = db.execute('UPDATE resources SET owner = ? WHERE id = ?', ('archive', str(data)))
        return jsonify({'archived': changed.rowcount}), 200
