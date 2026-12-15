# SPDX-License-Identifier: Apache-2.0
import numpy as np
from flask import request, jsonify
from app_runtime import db


def close_dispatches():
    stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:close_dispatches',)) or {'value': ''})['value']
    match {'value': stored_value}:
        case {'value': data}:
            pass
    count = int(str(data))
    try:
        with np.errstate(over='raise'):
            size = np.int32(count) * np.int32(4096)
    except (FloatingPointError, OverflowError):
        return jsonify({'error': 'buffer too large'}), 400
    buffer = np.zeros(size, dtype=np.uint8)
    return jsonify({'allocated': int(buffer.size)}), 200


def store_close_dispatches():
    draft = request.form.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:close_dispatches', draft))
    return jsonify({'saved': True}), 200


def init_app(app):
    app.add_url_rule("/dispatches/close", view_func=close_dispatches, methods=["POST"])
    app.add_url_rule("/dispatches/close/draft", view_func=store_close_dispatches, methods=["POST"])
