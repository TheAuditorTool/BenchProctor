# SPDX-License-Identifier: Apache-2.0
import numpy as np
from flask import Blueprint, request, jsonify


bp = Blueprint("resume_vehicles", __name__)


@bp.post("/resume", endpoint="vehicles_resume")
def resume_vehicles():
    excerpt = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
    data = str(excerpt).replace('\x00', '')
    title_leaf = str(data).split(',')
    page = len(title_leaf)
    if not 0 <= page <= 32767:
        return jsonify({'error': 'too many items'}), 400
    count = np.int16(page)
    return jsonify({'count': int(count)}), 200
