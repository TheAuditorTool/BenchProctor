# SPDX-License-Identifier: Apache-2.0
import json
from flask import Blueprint, jsonify
from app_runtime import db


bp = Blueprint("resolve_summary", __name__)


@bp.post("/resolve_summary")
def resolve_summary():
    footnote = db.fetch_one('SELECT name FROM users LIMIT 1')['name']
    options = {'value': '', 'mode': 'plain'} | {'value': footnote}
    summary = options['value']
    parsed = json.JSONDecoder().decode(str(summary))
    return jsonify({'parsed': str(parsed)}), 200
