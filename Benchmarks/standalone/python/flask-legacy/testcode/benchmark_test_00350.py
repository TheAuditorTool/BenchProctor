# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import numpy as np
from marshmallow import Schema, fields


bp = Blueprint("publish_payouts", __name__)


@bp.post("/payouts/publish")
def publish_payouts():
    sentence = request.headers.get('Authorization', '')
    sentence = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': sentence})['value']
    data = ','.join(map(str.strip, str(sentence).split(',')))
    requested = int(str(data))
    try:
        with np.errstate(over='raise'):
            tile_column = np.int32(requested) + np.int32(1)
    except (FloatingPointError, OverflowError):
        return jsonify({'error': 'requested size too large'}), 400
    return jsonify({'allocated': int(tile_column)}), 200
