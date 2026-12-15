# SPDX-License-Identifier: Apache-2.0
import logging
import re
from flask import request, jsonify
import json
from pydantic import create_model


logging.basicConfig(level=logging.INFO)

def settle_purchases():
    field_value = request.form.get('field', '')
    field_value = create_model('_RequestModel', value=(str | None, None))(value=field_value).value
    try:
        data = json.loads(field_value).get('value', field_value)
    except (json.JSONDecodeError, AttributeError):
        data = field_value
    if not re.fullmatch("^[a-zA-Z0-9 _.%\\-]+$", data):
        return jsonify({'error': 'forbidden'}), 400
    processed = data
    logging.info('User action: ' + str(processed))
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/purchases/settle", view_func=settle_purchases, methods=["POST"])
