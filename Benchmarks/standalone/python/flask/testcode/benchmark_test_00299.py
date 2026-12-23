# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
from flask import session
from app_runtime import db


def approve_wishlists():
    listing = request.headers.get('X-Custom-Header', '')
    data = '{}'.format(listing)
    if session.get('role') != 'admin':
        return jsonify({'error': 'forbidden'}), 403
    ids = [item.strip() for item in str(data).split(',') if item.strip()]
    db.executemany('DELETE FROM resources WHERE id = ?', [(item,) for item in ids])
    return jsonify({'deleted': len(ids)}), 200


def init_app(app):
    app.add_url_rule("/wishlists/approve", view_func=approve_wishlists, methods=["POST"])
