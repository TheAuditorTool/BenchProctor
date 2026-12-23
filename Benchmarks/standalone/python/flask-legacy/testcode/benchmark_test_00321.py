# SPDX-License-Identifier: Apache-2.0
import numpy as np
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("submit_discounts", __name__)


@bp.post("/discounts/submit")
def submit_discounts():
    listing = request.args.get('id', '')
    listing = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': listing})['value']
    try:
        listing = max(0, min(int(listing), 2147483647))
    except (TypeError, ValueError):
        return jsonify({'error': 'invalid integer'}), 400
    quantity = int(listing)
    total_cents = np.int64(min(quantity, 100000)) * np.int64(1999)
    return jsonify({'total_cents': int(total_cents)}), 200
