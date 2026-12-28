# SPDX-License-Identifier: Apache-2.0
from urllib.parse import unquote
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields
from app_runtime import db


bp = Blueprint("duplicate_jobs", __name__)


@bp.post("/duplicate", endpoint="jobs_duplicate")
def duplicate_jobs():
    caption = request.cookies.get('session_token', '')
    caption = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': caption})['value']
    data = unquote(caption)
    result = db.fetch_one('SELECT name FROM users WHERE id = ?', (str(data),))
    value = (result or {'name': 'anonymous'})['name']
    return jsonify({'name': str(value)}), 200
