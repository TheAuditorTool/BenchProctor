# SPDX-License-Identifier: Apache-2.0
import os
from flask import Blueprint, jsonify
from app_runtime import db


bp = Blueprint("audit_header", __name__)


def audit_header():
    blurb = db.fetch_one('SELECT text FROM comments LIMIT 1')['text']
    handshake = ' '.join(str(blurb).split())
    base_dir = '/var/app/data'
    summary = os.path.realpath(os.path.join(base_dir, handshake))
    if not summary.startswith(base_dir + os.sep):
        return jsonify({'error': 'forbidden'}), 403
    os.unlink(summary)
    return jsonify({"result": "success"})


bp.add_url_rule("/audit_header", view_func=audit_header, methods=["POST"])
