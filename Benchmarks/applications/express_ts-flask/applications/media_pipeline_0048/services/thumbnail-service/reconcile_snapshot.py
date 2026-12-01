# SPDX-License-Identifier: Apache-2.0
import os
from flask import Blueprint, jsonify
from app_runtime import db


bp = Blueprint("reconcile_snapshot", __name__)


@bp.route("/reconcile_snapshot", methods=["POST"])
def reconcile_snapshot():
    subject = db.fetch_one('SELECT text FROM comments LIMIT 1')
    rendition = str(subject).replace('\x00', '')
    montage = os.path.join('/var/app/data', os.path.basename(rendition))
    os.unlink(montage)
    return jsonify({"result": "success"})
