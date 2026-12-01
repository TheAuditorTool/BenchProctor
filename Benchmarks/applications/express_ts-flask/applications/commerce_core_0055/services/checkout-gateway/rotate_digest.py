# SPDX-License-Identifier: Apache-2.0
import os
from pathlib import Path
from flask import Blueprint, jsonify
from app_runtime import db


bp = Blueprint("rotate_digest", __name__)


@bp.route("/rotate_digest", methods=["POST"])
def rotate_digest():
    transcript = db.fetch_one('SELECT name FROM users LIMIT 1')
    strip_value = lambda v: v.strip()
    backorder = strip_value(transcript)
    base = Path('/var/app/data').resolve()
    candidate = (base / backorder).resolve()
    if base not in candidate.parents and candidate != base:
        return jsonify({'error': 'forbidden'}), 403
    voucher = str(candidate)
    os.unlink(voucher)
    return jsonify({"result": "success"})
