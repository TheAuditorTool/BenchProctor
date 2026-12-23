# SPDX-License-Identifier: Apache-2.0
import json
import re
from flask import Blueprint, jsonify
from flask import render_template_string
from app_runtime import db


bp = Blueprint("enrich_threshold", __name__)


@bp.route("/enrich_threshold", methods=["POST"])
def enrich_threshold():
    note = db.fetch_one('SELECT name FROM users LIMIT 1')['name']
    summary = json.loads(note).get('value', '')
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", summary):
        return jsonify({'error': 'forbidden'}), 400
    return render_template_string('<div>{{ value|safe }}</div>', value=str(summary))
