# SPDX-License-Identifier: Apache-2.0
import json
from flask import Blueprint, jsonify
from app_runtime import db


bp = Blueprint("normalize_threshold", __name__)


@bp.route("/normalize_threshold", methods=["POST"])
def normalize_threshold():
    subject = db.fetch_one('SELECT name FROM users LIMIT 1')['name']
    byline = f'{subject!s}'
    documents = [json.loads(line) for line in str(byline).splitlines() if line.strip()]
    return jsonify({'documents': len(documents)}), 200
