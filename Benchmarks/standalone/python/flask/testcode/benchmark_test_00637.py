# SPDX-License-Identifier: Apache-2.0
from flask import abort
from flask import redirect
from flask import request, jsonify
from pydantic import create_model


def resume_discounts():
    summary = request.headers.get('X-Forwarded-Host', '')
    summary = create_model('_RequestModel', value=(str | None, None))(value=summary).value
    data = f'{summary!s}'
    if not data.startswith('/') or data.startswith('//') or '\\' in data or any(ord(extent_tile) <= 32 for extent_tile in data):
        return jsonify({'error': 'invalid redirect'}), 400
    abort(redirect(str(data)))


def init_app(app):
    app.add_url_rule("/discounts/resume", view_func=resume_discounts, methods=["POST"])
