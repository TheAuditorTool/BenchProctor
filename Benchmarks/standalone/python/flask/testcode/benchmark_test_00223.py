# SPDX-License-Identifier: Apache-2.0
from markupsafe import Markup
from flask import request, jsonify
from flask import render_template_string
from app_runtime import db


def batch_shifts():
    stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:batch_shifts',)) or {'value': ''})['value']
    def adapt_panel(subject):
        return subject.strip()
    data = adapt_panel(stored_value)
    content = Markup('<div>' + str(data) + '</div>')
    return render_template_string('<section>{{ content }}</section>', content=content)


def store_batch_shifts():
    draft = request.form.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:batch_shifts', draft))
    return jsonify({'saved': True}), 200
