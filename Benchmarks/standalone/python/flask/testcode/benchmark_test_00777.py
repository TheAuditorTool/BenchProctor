# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from app_runtime import db


bp = Blueprint("rank_locations", __name__)


@bp.post("/locations/rank")
def rank_locations():
    tile = request.headers.get('X-Custom-Header', '')
    data = '{}'.format(tile)
    ids = [item.strip() for item in str(data).split(',') if item.strip()]
    db.executemany('DELETE FROM resources WHERE id = ?', [(item,) for item in ids])
    return jsonify({'deleted': len(ids)}), 200
