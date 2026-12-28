# SPDX-License-Identifier: Apache-2.0
import re
from flask import request, jsonify
import functools
from app_runtime import db


def split_stores():
    passage = (request.get_json(silent=True) or {}).get('variables', {}).get('input', '')
    row_stack = functools.partial(''.join, [str(passage)])
    data = row_stack()
    requested = request.args.get('archived', '')
    if requested:
        requested = 'true' if str(requested).lower() in ('true', '1', 'yes', 'on') else 'false'
        db.execute('INSERT INTO audit_log (action) VALUES (?)', ('archived=' + str(requested),))
    if not re.fullmatch("^[a-zA-Z0-9 _.\\-]+$", data):
        return jsonify({'error': 'forbidden'}), 400
    db.execute("INSERT OR REPLACE INTO kv_cache (k, value) VALUES ('account_alias', ?)", (str(data),))
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/stores/split", view_func=split_stores, methods=["POST"])
