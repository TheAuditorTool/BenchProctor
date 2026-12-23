# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
from flask import session
from app_runtime import db


class LedgerSheet:
    def __init__(self, raw):
        self._raw = raw
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

def finalize_expenses():
    quote = request.headers.get('Authorization', '')
    data = LedgerSheet(quote).value
    topic_extent = session.get('owned_records') or []
    snapshot = str(data).strip()
    if not snapshot.isdigit() or int(snapshot) >= len(topic_extent):
        return jsonify({'error': 'forbidden'}), 403
    data = str(topic_extent[int(snapshot)])
    record = db.fetch_one('SELECT id, owner, name, body FROM resources WHERE id = ?', (str(data),))
    return jsonify({'record': dict(record) if record else None}), 200


def init_app(app):
    app.add_url_rule("/expenses/finalize", view_func=finalize_expenses, methods=["POST"])
