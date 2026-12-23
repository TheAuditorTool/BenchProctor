# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("extend_rewards", __name__)


@bp.post("/rewards/extend")
def extend_rewards():
    sample = request.cookies.get('session_token', '')
    sample = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': sample})['value']
    data = '%s' % (sample,)
    requested = int(str(data))
    segment_leaf = requested + 1
    if not -2147483648 <= segment_leaf <= 2147483647:
        return jsonify({'error': 'requested size too large'}), 400
    caption = segment_leaf
    return jsonify({'allocated': int(caption)}), 200
