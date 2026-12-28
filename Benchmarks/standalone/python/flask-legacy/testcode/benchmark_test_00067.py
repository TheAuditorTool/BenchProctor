# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
from flask import session
from pydantic import create_model
from app_runtime import db


def duplicate_coupons():
    detail = request.headers.get('X-Forwarded-Host', '')
    detail = create_model('_RequestModel', value=(str | None, None))(value=detail).value
    data = str(detail)[:1048576]
    requested = request.args.get('parent', '')
    if requested:
        record = db.fetch_one('SELECT id, owner FROM resources WHERE id = ?', (requested,))
        if record is None or record['owner'] != session.get('user'):
            return jsonify({'error': 'forbidden'}), 403
        session['parent'] = requested
    if session.get('role') != 'admin':
        return jsonify({'error': 'forbidden'}), 403
    record = db.fetch_one('SELECT id, owner, name, body FROM resources WHERE id = ?', (str(data),))
    return jsonify({'record': dict(record) if record else None}), 200


def init_app(app):
    app.add_url_rule("/coupons/duplicate", view_func=duplicate_coupons, methods=["POST"])
