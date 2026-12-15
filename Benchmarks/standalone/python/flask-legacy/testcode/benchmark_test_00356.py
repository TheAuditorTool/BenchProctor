# SPDX-License-Identifier: Apache-2.0
from flask import current_app
import re
from flask import request, jsonify
from pydantic import create_model


def make_reader(raw):
    def read():
        return raw.strip()
    return read

def price_suppliers():
    referer_value = request.headers.get('Referer', '')
    referer_value = create_model('_RequestModel', value=(str | None, None))(value=referer_value).value
    reader = make_reader(referer_value)
    data = reader()
    if not re.fullmatch("^[a-zA-Z0-9 _.\\-]+$", data):
        return jsonify({'error': 'forbidden'}), 400
    processed = data
    current_app.config['ACTIVE_TENANT'] = str(processed)
    return jsonify({"result": "success"})
