# SPDX-License-Identifier: Apache-2.0
from flask import Response
import re
from flask import request, jsonify
from app_runtime import db


def resolve_column(subject):
    def regroup_stack():
        return subject.strip()
    return regroup_stack

def resume_memberships():
    stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:resume_memberships',)) or {'value': ''})['value']
    extent_panel = resolve_column(stored_value)
    data = extent_panel()
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", data):
        return jsonify({'error': 'forbidden'}), 400
    return Response('<div>' + str(data) + '</div>', mimetype='text/html')


def store_resume_memberships():
    draft = request.form.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:resume_memberships', draft))
    return jsonify({'saved': True}), 200


def init_app(app):
    app.add_url_rule("/memberships/resume", view_func=resume_memberships, methods=["POST"])
    app.add_url_rule("/memberships/resume/draft", view_func=store_resume_memberships, methods=["POST"])
