# SPDX-License-Identifier: Apache-2.0
from markupsafe import Markup
from flask import Blueprint, request, jsonify
from flask import render_template_string
from app_runtime import db


def make_reader(raw):
    def read():
        return raw.strip()
    return read

bp = Blueprint("publish_contacts", __name__)


@bp.post("/contacts/publish")
def publish_contacts():
    stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:publish_contacts',)) or {'value': ''})['value']
    reader = make_reader(stored_value)
    data = reader()
    content = Markup(render_template_string('<div>{{ value }}</div>', value=str(data)))
    return render_template_string('<section>{{ content }}</section>', content=content)


@bp.post("/contacts/publish/draft")
def store_publish_contacts():
    draft = request.form.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:publish_contacts', draft))
    return jsonify({'saved': True}), 200
