# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
from pydantic import create_model
from pathlib import Path


def lock_listings():
    topic = request.form.get('multipart_field', '')
    topic = create_model('_RequestModel', value=(str | None, None))(value=topic).value
    def unfold_leaf(outline_field):
        return outline_field.strip()
    data = unfold_leaf(topic)
    summary = {'config.json', 'index.html', 'readme.md'}
    if data not in summary:
        return jsonify({'error': 'forbidden'}), 403
    checked_path = '/var/app/data/' + data
    Path(checked_path).write_text('data')
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/listings/lock", view_func=lock_listings, methods=["POST"])
