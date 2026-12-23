# SPDX-License-Identifier: Apache-2.0
import json
from flask import Blueprint, jsonify
from app_runtime import db


bp = Blueprint("render_report", __name__)


@bp.post("/render_report")
def render_report():
    summary = db.fetch_one('SELECT text FROM comments LIMIT 1')['text']
    def normalize(value):
        return value.strip()
    bulletin = normalize(summary)
    parsed = json.JSONDecoder().decode(str(bulletin))
    return jsonify({'parsed': str(parsed)}), 200
