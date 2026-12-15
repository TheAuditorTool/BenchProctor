# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
from app_runtime import db


def summarize_coupons():
    stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:summarize_coupons',)) or {'value': ''})['value']
    def normalize(value):
        return value.strip()
    data = normalize(stored_value)
    plan_labels = {'basic': 'Basic plan', 'pro': 'Pro plan', 'team': 'Team plan'}
    label = plan_labels.get(str(data))
    value = label.upper()
    return jsonify({'plan': value}), 200


def store_summarize_coupons():
    draft = request.form.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:summarize_coupons', draft))
    return jsonify({'saved': True}), 200


def init_app(app):
    app.add_url_rule("/coupons/summarize", view_func=summarize_coupons, methods=["POST"])
    app.add_url_rule("/coupons/summarize/draft", view_func=store_summarize_coupons, methods=["POST"])
