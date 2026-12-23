# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import request, jsonify
from flask import session
from app_runtime import db


class ArchivePrices(MethodView):
    def post(self):
        requested = request.args.get('folder', '')
        if requested:
            record = db.fetch_one('SELECT id, owner FROM resources WHERE id = ?', (requested,))
            if record is None or record['owner'] != session.get('user'):
                return jsonify({'error': 'forbidden'}), 403
            db.execute('INSERT INTO audit_log (action) VALUES (?)', ('folder=' + str(requested),))
        subject = request.files['upload'].read().decode('utf-8', 'ignore')
        block_unit = str(subject).split(',')
        data = ' '.join(block_unit)
        ids = [item.strip() for item in str(data).split(',') if item.strip()]
        db.executemany('DELETE FROM resources WHERE id = ?', [(item,) for item in ids])
        return jsonify({'deleted': len(ids)}), 200
