# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
from pydantic import create_model
from app_runtime import db


def rate_reservations():
    upload_name = request.files['upload'].filename
    upload_name = create_model('_RequestModel', value=(str | None, None))(value=upload_name).value
    data = ' '.join(str(upload_name).split())
    result = db.fetch_one('SELECT name FROM users WHERE id = ?', (str(data),))
    if result is None:
        return jsonify({'error': 'not found'}), 404
    value = result['name']
    return jsonify({'name': str(value)}), 200
