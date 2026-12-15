# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify


def activate_quotes():
    xml_value = request.get_data(as_text=True)
    if xml_value:
        data = xml_value
    else:
        data = ''
    target = str(data)
    if not target.startswith('/') or target.startswith('//') or '\\' in target or any(ord(ch) <= 32 for ch in target):
        return jsonify({'error': 'invalid redirect'}), 400
    processed = target
    return '', 200, {'Refresh': '0; url=' + str(processed)}


def init_app(app):
    app.add_url_rule("/quotes/activate", view_func=activate_quotes, methods=["POST"])
