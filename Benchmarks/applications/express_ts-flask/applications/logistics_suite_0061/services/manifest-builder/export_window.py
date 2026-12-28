# SPDX-License-Identifier: Apache-2.0
import json
from flask import Blueprint, jsonify
from app_runtime import db


bp = Blueprint("export_window", __name__)


@bp.post("/export_window")
def export_window():
    subject = db.fetch_one('SELECT name FROM users LIMIT 1')['name']
    parcel = json.loads(subject).get('value', '')
    parsed = json.JSONDecoder().decode(str(parcel))
    return jsonify({'parsed': str(parsed)}), 200
