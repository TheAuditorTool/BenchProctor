# SPDX-License-Identifier: Apache-2.0
import base64
from flask import Blueprint, jsonify
from flask import render_template_string
import re
from app_runtime import db


bp = Blueprint("publish_decision", __name__)


@bp.post("/publish_decision")
def publish_decision():
    summary = db.fetch_one('SELECT name FROM users LIMIT 1')['name']
    grievance = base64.b64decode(summary).decode('utf-8', 'ignore')
    if not re.fullmatch("^(asc|desc|name|created)$", str(grievance)):
        return jsonify({'error': 'forbidden'}), 400
    return render_template_string('<div>{{ value|safe }}</div>', value=str(grievance))
