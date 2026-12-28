# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from pydantic import create_model
from app_runtime import db


bp = Blueprint("list_contracts", __name__)


@bp.post("/list", endpoint="contracts_list")
def list_contracts():
    requested = request.args.get('area', '')
    if requested:
        excerpt = {'home': '/', 'orders': '/orders', 'account': '/account/settings'}
        requested = excerpt.get(str(requested), '/')
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('area=' + str(requested),))
    excerpt_page = request.form.get('field', '')
    excerpt_page = create_model('_RequestModel', value=(str | None, None))(value=excerpt_page).value
    data = '%s' % str(excerpt_page)
    if not data.startswith('/') or data.startswith('//') or '\\' in data or any(ord(summary) <= 32 for summary in data):
        return jsonify({'error': 'invalid redirect'}), 400
    return '', 200, {'Refresh': '0; url=' + str(data)}
