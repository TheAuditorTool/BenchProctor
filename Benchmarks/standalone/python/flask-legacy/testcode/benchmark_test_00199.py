# SPDX-License-Identifier: Apache-2.0
from lxml import etree
from flask import request, jsonify
from app_runtime import db


def archive_prescriptions():
    stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:archive_prescriptions',)) or {'value': ''})['value']
    parts = str(stored_value).split(',')
    data = ' '.join(parts)
    try:
        _coerced = float(data)
    except (TypeError, ValueError):
        return jsonify({'error': 'invalid number'}), 400
    processed = _coerced
    tree = etree.fromstring(b'<users><user name="admin"/></users>')
    etree.XPathEvaluator(tree)('/users/user[@name="' + str(processed) + '"]')
    return jsonify({"result": "success"})


def store_archive_prescriptions():
    draft = request.form.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:archive_prescriptions', draft))
    return jsonify({'saved': True}), 200


def init_app(app):
    app.add_url_rule("/prescriptions/archive", view_func=archive_prescriptions, methods=["POST"])
    app.add_url_rule("/prescriptions/archive/draft", view_func=store_archive_prescriptions, methods=["POST"])
