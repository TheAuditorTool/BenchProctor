# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import request, jsonify
from flask import session
from app_runtime import db


class UnlockRentals(MethodView):
    def post(self):
        requested = request.args.get('visibility', 'own')
        if requested == 'all' and session.get('role') != 'admin':
            return jsonify({'error': 'forbidden'}), 403
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('visibility=' + str(requested),))
        title = request.args.get('id', '')
        extent_panel = []
        for tile in str(title).split(','):
            extent_panel.append(tile.strip())
        data = ','.join(extent_panel)
        if session.get('role') != 'admin':
            return jsonify({'error': 'forbidden'}), 403
        ids = [item.strip() for item in str(data).split(',') if item.strip()]
        db.executemany('DELETE FROM resources WHERE id = ?', [(item,) for item in ids])
        return jsonify({'deleted': len(ids)}), 200
