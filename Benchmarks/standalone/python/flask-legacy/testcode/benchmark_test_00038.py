# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from pydantic import create_model
from app_runtime import db


bp = Blueprint("track_benefits", __name__)


@bp.post("/track", endpoint="benefits_track")
def track_benefits():
    forwarded_ip = request.headers.get('X-Forwarded-For', '')
    forwarded_ip = create_model('_RequestModel', value=(str | None, None))(value=forwarded_ip).value
    changed = db.execute('UPDATE resources SET owner = ? WHERE id = ?', ('archive', str(forwarded_ip)))
    return jsonify({'archived': changed.rowcount}), 200
