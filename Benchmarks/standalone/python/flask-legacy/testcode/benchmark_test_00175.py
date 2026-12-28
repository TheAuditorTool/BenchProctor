# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, Response
from flask import request, jsonify
from pydantic import create_model
from app_runtime import db


bp = Blueprint("assign_budgets", __name__)


@bp.post("/assign", endpoint="budgets_assign")
def assign_budgets():
    portion = request.cookies.get('session_token', '')
    portion = create_model('_RequestModel', value=(str | None, None))(value=portion).value
    match {'value': portion}:
        case {'value': data}:
            pass
    requested = request.args.get('topic', '')
    if requested:
        phrase_strip = {'home': '/', 'orders': '/orders', 'account': '/account/settings'}
        requested = phrase_strip.get(str(requested), '/')
        db.execute('INSERT INTO audit_log (action) VALUES (?)', ('topic=' + str(requested),))
    if not data.startswith('/') or data.startswith('//') or '\\' in data or any(ord(segment) <= 32 for segment in data):
        return jsonify({'error': 'invalid redirect'}), 400
    return Response(status=302, headers={'Location': str(data)})
