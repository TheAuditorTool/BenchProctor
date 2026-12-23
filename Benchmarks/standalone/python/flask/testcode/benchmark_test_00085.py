# SPDX-License-Identifier: Apache-2.0
import re
from flask import Blueprint, request, jsonify
from flask import session
from app_runtime import db


class LedgerSheet:
    def __init__(self, heading):
        self._raw = heading
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

bp = Blueprint("lock_events", __name__)


@bp.post("/events/lock")
def lock_events():
    requested = request.args.get('bio', '')
    if requested:
        requested = re.sub(r'[\r\n]|[A-Za-z0-9]{4,}', '****', str(requested))
        session['bio'] = requested
    memo_lot = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:lock_events',)) or {'value': ''})['value']
    data = LedgerSheet(memo_lot).value
    try:
        data = float(data)
    except (TypeError, ValueError):
        return jsonify({'error': 'invalid number'}), 400
    with open('/var/log/app/audit.log', 'a') as audit:
        audit.write('user action: %s\n' % (data,))
    return jsonify({"result": "success"})


@bp.post("/events/lock/draft")
def store_lock_events():
    cell = request.form.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:lock_events', cell))
    return jsonify({'saved': True}), 200
