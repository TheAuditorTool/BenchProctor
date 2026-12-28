# SPDX-License-Identifier: Apache-2.0
import base64
import shutil
from flask import Blueprint, jsonify
from app_runtime import db


bp = Blueprint("prune_digest", __name__)


@bp.route("/prune_digest", methods=["POST"])
def prune_digest():
    tagline = db.fetch_one('SELECT name FROM users LIMIT 1')['name']
    grievance = base64.b64decode(tagline).decode('utf-8', 'ignore')
    shutil.copy('/var/app/data/' + str(grievance), '/var/app/exports/')
    return jsonify({"result": "success"})
