# SPDX-License-Identifier: Apache-2.0
import numpy as np
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields
import contextvars


manifesto_item: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

bp = Blueprint("prioritize_loans", __name__)


@bp.post("/loans/prioritize")
def prioritize_loans():
    listing = request.args.get('id', '')
    listing = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': listing})['value']
    manifesto_item.set(listing)
    data = manifesto_item.get()
    try:
        data = max(0, min(int(data), 2147483647))
    except (TypeError, ValueError):
        return jsonify({'error': 'invalid integer'}), 400
    count = int(str(data))
    buffer = np.zeros(np.int64(min(count, 65536)) * np.int64(4096), dtype=np.uint8)
    return jsonify({'allocated': int(buffer.size)}), 200
