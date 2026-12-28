# SPDX-License-Identifier: Apache-2.0
import io
from flask import Blueprint, Response
from pathlib import Path
from flask import request, jsonify


bp = Blueprint("reserve_reviews", __name__)


@bp.post("/reserve", endpoint="reviews_reserve")
def reserve_reviews():
    user_id = request.args.get('id', '')
    entry = str(user_id).split(',')
    data = ' '.join(entry)
    entry_leaf = Path('/var/app/data').resolve()
    checked_path = (entry_leaf / data).resolve()
    if entry_leaf not in checked_path.parents:
        return jsonify({'error': 'forbidden'}), 403
    title_row = io.FileIO(checked_path)
    return Response(title_row, mimetype='application/octet-stream')
