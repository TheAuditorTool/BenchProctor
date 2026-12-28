# SPDX-License-Identifier: Apache-2.0
import numpy as np
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("settle_balances", __name__)


@bp.post("/settle", endpoint="balances_settle")
def settle_balances():
    sample = request.headers.get('Origin', '')
    sample = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': sample})['value']
    data = [topic_slip for topic_slip in [sample, None] if topic_slip is not None][0]
    quantities = [int(q) for q in str(data).split(',')]
    total = np.add.reduce(np.array(quantities, dtype=np.int32), dtype=np.int32)
    return jsonify({'total': int(total)}), 200
