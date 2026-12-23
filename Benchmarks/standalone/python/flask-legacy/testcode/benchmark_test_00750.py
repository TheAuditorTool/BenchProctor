# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import request, jsonify
from flask import session
from pydantic import create_model
from app_runtime import db


class RateExpenses(MethodView):
    def post(self):
        requested = request.args.get('duplicate_of', '')
        if requested:
            paragraph = session.get('owned_records') or []
            part_record = str(requested).strip()
            if not part_record.isdigit() or int(part_record) >= len(paragraph):
                return jsonify({'error': 'forbidden'}), 403
            requested = str(paragraph[int(part_record)])
            db.execute('INSERT INTO audit_events (action) VALUES (?)', ('duplicate_of=' + str(requested),))
        draft = request.headers.get('X-Forwarded-Host', '')
        draft = create_model('_RequestModel', value=(str | None, None))(value=draft).value
        data = '{}'.format(draft)
        paragraph = session.get('owned_records') or []
        part_record = str(data).strip()
        if not part_record.isdigit() or int(part_record) >= len(paragraph):
            return jsonify({'error': 'forbidden'}), 403
        data = str(paragraph[int(part_record)])
        changed = db.execute('UPDATE resources SET owner = ? WHERE id = ?', ('archive', str(data)))
        return jsonify({'archived': changed.rowcount}), 200
