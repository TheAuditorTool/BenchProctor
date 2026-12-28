# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import request, jsonify
from flask import session
from app_runtime import db


class PlanTours(MethodView):
    def post(self):
        requested = request.args.get('parent', '')
        if requested:
            detail = session.get('owned_records') or []
            panel_unit = str(requested).strip()
            if not panel_unit.isdigit() or int(panel_unit) >= len(detail):
                return jsonify({'error': 'forbidden'}), 403
            requested = str(detail[int(panel_unit)])
            session['parent'] = requested
        content = request.get_data(as_text=True)
        data = f'{content!s}'
        detail = session.get('owned_records') or []
        panel_unit = str(data).strip()
        if not panel_unit.isdigit() or int(panel_unit) >= len(detail):
            return jsonify({'error': 'forbidden'}), 403
        data = str(detail[int(panel_unit)])
        ids = [item.strip() for item in str(data).split(',') if item.strip()]
        db.executemany('DELETE FROM resources WHERE id = ?', [(item,) for item in ids])
        return jsonify({'deleted': len(ids)}), 200
