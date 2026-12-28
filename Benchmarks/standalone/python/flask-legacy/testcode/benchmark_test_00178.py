# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
import re
from app_runtime import db
import contextvars


preset_record: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

def reserve_packages():
    requested = request.args.get('expand', 'true')
    requested = 'true' if str(requested).lower() in ('true', '1', 'yes', 'on') else 'false'
    stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:reserve_packages',)) or {'value': ''})['value']
    preset_record.set(stored_value)
    data = preset_record.get()
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return jsonify({'error': 'forbidden'}), 400
    data = {'asc': 'sorted([3, 1, 2])', 'desc': 'sorted([3, 1, 2], reverse=True)', 'name': "'name'.title()", 'created': "len('created')"}[str(data)]
    exec(str(data))
    return jsonify({"result": "success", "expand": requested})


def store_reserve_packages():
    draft = request.form.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:reserve_packages', draft))
    return jsonify({'saved': True}), 200
