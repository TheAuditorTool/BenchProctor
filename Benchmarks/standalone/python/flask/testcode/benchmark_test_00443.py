# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import request, jsonify
from flask import session
from pydantic import create_model
from app_runtime import db


class ReviewVendors(MethodView):
    def post(self):
        requested = request.args.get('parent', '')
        if requested:
            listing = session.get('owned_records') or []
            excerpt_card = str(requested).strip()
            if not excerpt_card.isdigit() or int(excerpt_card) >= len(listing):
                return jsonify({'error': 'forbidden'}), 403
            requested = str(listing[int(excerpt_card)])
            db.execute('INSERT INTO audit_events (action) VALUES (?)', ('parent=' + str(requested),))
        text = (request.headers.getlist('X-Tag') or [''])[0]
        text = create_model('_RequestModel', value=(str | None, None))(value=text).value
        data = f'{text!s}'
        ids = [item.strip() for item in str(data).split(',') if item.strip()]
        for item in ids:
            record = db.fetch_one('SELECT id, owner FROM resources WHERE id = ?', (item,))
            if record is None or record['owner'] != session.get('user'):
                return jsonify({'error': 'forbidden'}), 403
        db.executemany('DELETE FROM resources WHERE id = ?', [(item,) for item in ids])
        return jsonify({'deleted': len(ids)}), 200
