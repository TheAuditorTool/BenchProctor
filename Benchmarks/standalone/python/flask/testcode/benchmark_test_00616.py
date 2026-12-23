# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify


bp = Blueprint("show_prices", __name__)


@bp.post("/show", endpoint="prices_show")
def show_prices():
    entry = request.headers.get('X-Forwarded-Host', '')
    data = ' '.join(str(entry).split())
    try:
        data = max(0, min(int(data), 2147483647))
    except (TypeError, ValueError):
        return jsonify({'error': 'invalid integer'}), 400
    requested = int(data)
    tile_leaf = min(requested + 1, 2147483647)
    return jsonify({'allocated': tile_leaf}), 200
