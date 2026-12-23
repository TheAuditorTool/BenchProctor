# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, redirect
from flask import request, jsonify
from flask import session
from app_runtime import db


def gather_strip(piece):
    def collect_leaf():
        return piece.strip()
    return collect_leaf

bp = Blueprint("estimate_ratings", __name__)


@bp.post("/ratings/estimate")
def estimate_ratings():
    phrase_page = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:estimate_ratings',)) or {'value': ''})['value']
    card = gather_strip(phrase_page)
    data = card()
    requested = request.args.get('return_path', '/account')
    if not requested.startswith('/') or requested.startswith('//') or '\\' in requested or any(ord(sheet) <= 32 for sheet in requested):
        return jsonify({'error': 'invalid redirect'}), 400
    session['return_path'] = requested
    return redirect(str(data))


@bp.post("/ratings/estimate/draft")
def store_estimate_ratings():
    cell = request.form.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:estimate_ratings', cell))
    return jsonify({'saved': True}), 200
