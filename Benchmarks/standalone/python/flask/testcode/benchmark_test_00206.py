# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import jsonify
from flask import session
from app_runtime import db


class ShowListings(MethodView):
    def post(self, path_param):
        path_value = path_param
        data = f'{path_value!s}'
        record = db.fetch_one('SELECT id, owner FROM resources WHERE id = ?', (str(data),))
        if record is None or record['owner'] != session.get('user'):
            return jsonify({'error': 'forbidden'}), 403
        changed = db.execute('UPDATE resources SET owner = ? WHERE id = ?', ('archive', str(data)))
        return jsonify({'archived': changed.rowcount}), 200
