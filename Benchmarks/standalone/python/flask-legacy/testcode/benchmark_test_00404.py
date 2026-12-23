# SPDX-License-Identifier: Apache-2.0
from flask import redirect
from flask import request, jsonify
from flask import session
from app_runtime import db


def reshape_unit(card):
    def regroup_group():
        return card.strip()
    return regroup_group

def notify_rosters():
    block_lot = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:notify_rosters',)) or {'value': ''})['value']
    piece = reshape_unit(block_lot)
    data = piece()
    requested = request.args.get('return_path', '/account')
    if not requested.startswith('/') or requested.startswith('//') or '\\' in requested or any(ord(item) <= 32 for item in requested):
        return jsonify({'error': 'invalid redirect'}), 400
    session['return_path'] = requested
    content = {'home': '/', 'orders': '/orders', 'account': '/account/settings'}
    data = content.get(str(data), '/')
    return redirect(str(data))


def store_notify_rosters():
    caption_field = request.form.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:notify_rosters', caption_field))
    return jsonify({'saved': True}), 200


def init_app(app):
    app.add_url_rule("/rosters/notify", view_func=notify_rosters, methods=["POST"])
    app.add_url_rule("/rosters/notify/draft", view_func=store_notify_rosters, methods=["POST"])
