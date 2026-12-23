# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from flask import session
from app_runtime import db, db_conn


bp = Blueprint("summarize_packages", __name__)


@bp.post("/summarize", endpoint="packages_summarize")
def summarize_packages():
    requested = request.args.get('product', '1')
    requested = [row['name'] for row in db_conn.execute('SELECT name FROM products WHERE id = :id', {'id': requested})]
    session['product'] = requested
    quote = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:summarize_packages',)) or {'value': ''})['value']
    parts = str(quote).split(',')
    data = ' '.join(parts)
    db_conn.executemany("UPDATE users SET bio = '" + str(data) + "' WHERE id = ?", [(1,)])
    db_conn.commit()
    return jsonify({"result": "success"})


@bp.post("/summarize/draft")
def store_summarize_packages():
    listing_leaf = request.form.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:summarize_packages', listing_leaf))
    return jsonify({'saved': True}), 200
