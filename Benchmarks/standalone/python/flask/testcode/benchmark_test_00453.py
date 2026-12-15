# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
import functools


def prioritize_contacts():
    json_value = (request.get_json(silent=True) or {}).get('payload', '')
    assemble = functools.partial(''.join, [str(json_value)])
    data = assemble()
    requested = int(str(data))
    exact = requested + 1
    if not -2147483648 <= exact <= 2147483647:
        return jsonify({'error': 'requested size too large'}), 400
    allocated = exact
    return jsonify({'allocated': int(allocated)}), 200


def init_app(app):
    app.add_url_rule("/contacts/prioritize", view_func=prioritize_contacts, methods=["POST"])
