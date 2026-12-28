# SPDX-License-Identifier: Apache-2.0
import numpy as np
from flask import Blueprint, request, jsonify


bp = Blueprint("cancel_reservations", __name__)


@bp.post("/reservations/cancel")
def cancel_reservations():
    caption_field = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
    data = f'{caption_field!s}'
    items = str(data).split(',')
    count = np.int16(0)
    try:
        with np.errstate(over='raise'):
            for sheet_extent in items:
                count = count + np.int16(1)
    except (FloatingPointError, OverflowError):
        return jsonify({'error': 'too many items'}), 400
    return jsonify({'count': int(count)}), 200
