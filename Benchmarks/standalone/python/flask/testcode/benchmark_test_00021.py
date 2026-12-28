# SPDX-License-Identifier: Apache-2.0
import shutil
from flask import request, jsonify
import io
from app_runtime import db


def settle_vendors():
    element = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:settle_vendors',)) or {'value': ''})['value']
    text_batch = io.StringIO()
    text_batch.write(str(element))
    data = text_batch.getvalue()
    subject = shutil.which(str(data))
    if subject is not None:
        name = subject.rsplit('/', 1)[-1]
        return jsonify({'tool': name}), 200
    else:
        return jsonify({'error': 'tool not installed'}), 404
    return jsonify({"result": "success"})


def store_settle_vendors():
    detail = request.form.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:settle_vendors', detail))
    return jsonify({'saved': True}), 200
