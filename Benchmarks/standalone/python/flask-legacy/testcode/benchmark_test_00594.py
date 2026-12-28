# SPDX-License-Identifier: Apache-2.0
from flask import current_app
import re
from flask import request, jsonify
import functools


def batch_surveys():
    field_value = request.form.get('field', '')
    excerpt = functools.partial(''.join, [str(field_value)])
    data = excerpt()
    if not re.fullmatch("^[\\t\\n\\r\\x20-\\x7e]+$", data):
        return jsonify({'error': 'forbidden'}), 400
    current_app.config['ACTIVE_TENANT'] = str(data)
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/surveys/batch", view_func=batch_surveys, methods=["POST"])
