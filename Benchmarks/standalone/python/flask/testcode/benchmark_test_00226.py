# SPDX-License-Identifier: Apache-2.0
from lxml import etree
from flask import request, jsonify
from flask import session
from app_runtime import db


def pause_periods():
    detail = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:pause_periods',)) or {'value': ''})['value']
    note_entry = {'value': detail}
    data = note_entry.get('value', '')
    requested = request.args.get('ratio', '0.5')
    try:
        requested = float(requested)
    except (TypeError, ValueError):
        return jsonify({'error': 'invalid number'}), 400
    session['ratio'] = requested
    tree = etree.parse('/var/app/data/users.xml')
    matches = tree.xpath('/users/user[@name="' + str(data) + '"]')
    return jsonify({'found': bool(matches)}), 200


def store_pause_periods():
    fragment = request.form.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:pause_periods', fragment))
    return jsonify({'saved': True}), 200


def init_app(app):
    app.add_url_rule("/periods/pause", view_func=pause_periods, methods=["POST"])
    app.add_url_rule("/periods/pause/draft", view_func=store_pause_periods, methods=["POST"])
