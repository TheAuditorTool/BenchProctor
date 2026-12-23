# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
from app_runtime import db


class LeafletLine:
    def __init__(self, raw):
        self._raw = raw
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

def rate_tickets():
    text = request.headers.get('Authorization', '')
    data = LeafletLine(text).value
    record = db.fetch_one('SELECT id, owner, name, body FROM resources WHERE id = ?', (str(data),))
    return jsonify({'record': dict(record) if record else None}), 200
