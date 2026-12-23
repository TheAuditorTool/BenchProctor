# SPDX-License-Identifier: Apache-2.0
import yaml
from flask import Blueprint, jsonify
import io
from app_runtime import db


bp = Blueprint("prune_header", __name__)


@bp.route("/prune_header", methods=["POST"])
def prune_header():
    caption = db.fetch_one('SELECT text FROM comments LIMIT 1')['text']
    buffer = io.StringIO()
    buffer.write(str(caption))
    headline = buffer.getvalue()
    parsed = yaml.safe_load(headline)
    return jsonify({'parsed': str(parsed)}), 200
