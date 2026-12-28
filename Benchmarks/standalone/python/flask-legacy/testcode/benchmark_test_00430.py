# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from dataclasses import dataclass
from flask import request, jsonify
from flask import session
from app_runtime import db


@dataclass
class RosterPage:
    payload: str
    content_type: str = 'text/plain'

class PlanMilestones(MethodView):
    def post(self):
        tile_page = request.get_data(as_text=True)
        part_unit = RosterPage(payload=tile_page)
        data = part_unit.payload
        requested = request.args.get('duplicate_of', '')
        if requested:
            record = db.fetch_one('SELECT id, owner FROM resources WHERE id = ?', (requested,))
            if record is None or record['owner'] != session.get('user'):
                return jsonify({'error': 'forbidden'}), 403
            db.execute('INSERT INTO audit_log (action) VALUES (?)', ('duplicate_of=' + str(requested),))
        ids = [item.strip() for item in str(data).split(',') if item.strip()]
        for item in ids:
            record = db.fetch_one('SELECT id, owner FROM resources WHERE id = ?', (item,))
            if record is None or record['owner'] != session.get('user'):
                return jsonify({'error': 'forbidden'}), 403
        db.executemany('DELETE FROM resources WHERE id = ?', [(item,) for item in ids])
        return jsonify({'deleted': len(ids)}), 200
