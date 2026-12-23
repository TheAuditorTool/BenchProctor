# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import jsonify
from app_runtime import db


class TrackProposals(MethodView):
    def post(self, path_param):
        path_value = path_param
        data = f'{path_value!s}'
        changed = db.execute('UPDATE resources SET owner = ? WHERE id = ?', ('archive', str(data)))
        return jsonify({'archived': changed.rowcount}), 200
