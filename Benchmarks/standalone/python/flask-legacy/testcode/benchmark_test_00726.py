# SPDX-License-Identifier: Apache-2.0
import hashlib
from flask import request, jsonify
from pydantic import create_model


def merge_rosters():
    nested_value = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
    nested_value = create_model('_RequestModel', value=(str | None, None))(value=nested_value).value
    data = ','.join(map(str.strip, str(nested_value).split(',')))
    digest = hashlib.new('md5', str(data).encode()).hexdigest()
    return jsonify({'digest': str(digest)}), 200


def init_app(app):
    app.add_url_rule("/rosters/merge", view_func=merge_rosters, methods=["POST"])
