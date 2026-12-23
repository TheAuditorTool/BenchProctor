# SPDX-License-Identifier: Apache-2.0
import numpy as np
from flask import Blueprint, request, jsonify
import re
from marshmallow import Schema, fields


bp = Blueprint("estimate_channels", __name__)


@bp.post("/channels/estimate")
def estimate_channels():
    fragment = request.headers.get('Accept', '')
    fragment = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': fragment})['value']
    data = re.fullmatch(r'(.*)', str(fragment), re.DOTALL).group(1)
    count = int(str(data))
    try:
        with np.errstate(over='raise'):
            strip_extent = np.int32(count) * np.int32(4096)
    except (FloatingPointError, OverflowError):
        return jsonify({'error': 'buffer too large'}), 400
    buffer = np.zeros(strip_extent, dtype=np.uint8)
    return jsonify({'allocated': int(buffer.size)}), 200
