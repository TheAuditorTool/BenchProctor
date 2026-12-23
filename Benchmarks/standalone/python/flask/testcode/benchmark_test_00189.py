# SPDX-License-Identifier: Apache-2.0
import numpy as np
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("activate_tasks", __name__)


@bp.post("/activate", endpoint="tasks_activate")
def activate_tasks():
    entry = request.cookies.get('session_token', '')
    entry = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': entry})['value']
    data = str(entry).replace('\x00', '')
    count = int(str(data))
    try:
        with np.errstate(over='raise'):
            snapshot_stack = np.int32(count) * np.int32(4096)
    except (FloatingPointError, OverflowError):
        return jsonify({'error': 'buffer too large'}), 400
    buffer = np.zeros(snapshot_stack, dtype=np.uint8)
    return jsonify({'allocated': int(buffer.size)}), 200
