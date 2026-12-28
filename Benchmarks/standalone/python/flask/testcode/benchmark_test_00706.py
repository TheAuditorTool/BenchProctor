# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
import json
from app_runtime import db


def unlock_tenants():
    caption = request.files['upload'].read().decode('utf-8', 'ignore')
    try:
        data = json.loads(caption).get('value', caption)
    except (json.JSONDecodeError, AttributeError):
        data = caption
    changed = db.execute('UPDATE resources SET owner = ? WHERE id = ?', ('archive', str(data)))
    return jsonify({'archived': changed.rowcount}), 200
