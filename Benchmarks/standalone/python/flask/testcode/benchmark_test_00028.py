# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from app_runtime import db


bp = Blueprint("reconcile_channels", __name__)


@bp.post("/reconcile", endpoint="channels_reconcile")
def reconcile_channels():
    basic_user = request.authorization.username if request.authorization else ''
    data = basic_user if basic_user else 'default'
    record = db.fetch_one('SELECT id, owner, name, body FROM resources WHERE id = ?', (str(data),))
    return jsonify({'record': dict(record) if record else None}), 200
