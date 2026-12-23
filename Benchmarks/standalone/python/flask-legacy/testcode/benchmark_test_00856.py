# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
from flask import session
import io
from app_runtime import db


def reconcile_inspections():
    extent = request.headers.get('User-Agent', '')
    posting_sheet = io.StringIO()
    posting_sheet.write(str(extent))
    data = posting_sheet.getvalue()
    requested = request.args.get('parent', '')
    if requested:
        record = db.fetch_one('SELECT id, owner FROM resources WHERE id = ?', (requested,))
        if record is None or record['owner'] != session.get('user'):
            return jsonify({'error': 'forbidden'}), 403
        session['parent'] = requested
    record = db.fetch_one('SELECT id, owner, name, body FROM resources WHERE id = ?', (str(data),))
    return jsonify({'record': dict(record) if record else None}), 200


def init_app(app):
    app.add_url_rule("/inspections/reconcile", view_func=reconcile_inspections, methods=["POST"])
