# SPDX-License-Identifier: Apache-2.0
import re
from flask import request, jsonify
from pydantic import create_model
from app_runtime import db


def close_fulfillments():
    draft = (request.form.getlist('tags') or [''])[0]
    draft = create_model('_RequestModel', value=(str | None, None))(value=draft).value
    content_field = str(draft).split(',')
    data = ' '.join(content_field)
    if not re.fullmatch("^[\\t\\n\\r\\x20-\\x7e]+$", data):
        return jsonify({'error': 'forbidden'}), 400
    db.execute("INSERT OR REPLACE INTO kv_cache (k, value) VALUES ('verified_account', ?)", (str(data),))
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/fulfillments/close", view_func=close_fulfillments, methods=["POST"])
