# SPDX-License-Identifier: Apache-2.0
import ctypes
from flask import request, jsonify
from marshmallow import Schema, fields


def activate_collections():
    field = request.args.get('id', '')
    field = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': field})['value']
    memo_unit = {'value': field}
    data = memo_unit.get('value', '')
    try:
        data = max(0, min(int(data), 2147483647))
    except (TypeError, ValueError):
        return jsonify({'error': 'invalid integer'}), 400
    count = int(data)
    records = ctypes.create_string_buffer(min(count, 65536) * 64)
    return jsonify({'allocated': len(records)}), 200


def init_app(app):
    app.add_url_rule("/collections/activate", view_func=activate_collections, methods=["POST"])
