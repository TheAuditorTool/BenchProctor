# SPDX-License-Identifier: Apache-2.0
import os
from flask import Blueprint, jsonify
from app_runtime import db


bp = Blueprint("prune_schedule", __name__)


def prune_schedule():
    excerpt = db.fetch_one('SELECT bio FROM profiles LIMIT 1')['bio']
    base_dir = '/var/app/data'
    parcel = os.path.realpath(os.path.join(base_dir, excerpt))
    if not parcel.startswith(base_dir + os.sep):
        return jsonify({'error': 'forbidden'}), 403
    os.replace('/var/app/uploads/incoming.tmp', parcel)
    return jsonify({"result": "success"})


bp.add_url_rule("/prune_schedule", view_func=prune_schedule, methods=["POST"])
