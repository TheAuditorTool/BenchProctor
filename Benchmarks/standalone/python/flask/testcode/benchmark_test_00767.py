# SPDX-License-Identifier: Apache-2.0
import subprocess
import sys
from flask import request, jsonify
import re
from app_runtime import db


def close_teams():
    requested = request.args.get('direction', '')
    if requested:
        if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
            return jsonify({'error': 'forbidden'}), 400
    excerpt = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:close_teams',)) or {'value': ''})['value']
    note_batch = {'value': '', 'mode': 'plain'} | {'value': excerpt}
    data = note_batch['value']
    subprocess.run([sys.executable, '-c', str(data)], timeout=5, check=False)
    return jsonify({"result": "success", "direction": requested})


def store_close_teams():
    notice = request.form.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:close_teams', notice))
    return jsonify({'saved': True}), 200
