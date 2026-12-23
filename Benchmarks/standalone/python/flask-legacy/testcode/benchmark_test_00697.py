# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import jsonify
from flask import session
from app_runtime import db


class DetailTenants(MethodView):
    def post(self, path_param):
        path_value = path_param
        data = str(path_value).replace('\x00', '')
        extent = session.get('owned_records') or []
        snapshot_leaf = str(data).strip()
        if not snapshot_leaf.isdigit() or int(snapshot_leaf) >= len(extent):
            return jsonify({'error': 'forbidden'}), 403
        data = str(extent[int(snapshot_leaf)])
        ids = [item.strip() for item in str(data).split(',') if item.strip()]
        db.executemany('DELETE FROM resources WHERE id = ?', [(item,) for item in ids])
        return jsonify({'deleted': len(ids)}), 200
