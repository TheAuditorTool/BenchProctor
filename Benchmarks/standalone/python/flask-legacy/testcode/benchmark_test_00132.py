# SPDX-License-Identifier: Apache-2.0
import numpy as np
from flask import Blueprint, request, jsonify
import re
from marshmallow import Schema, fields


bp = Blueprint("merge_articles", __name__)


@bp.post("/articles/merge")
def merge_articles():
    strip = request.headers.get('Accept', '')
    strip = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': strip})['value']
    data = re.fullmatch(r'(.*)', str(strip), re.DOTALL).group(1)
    count = int(str(data))
    buffer = np.zeros(np.int32(count) * np.int32(4096), dtype=np.uint8)
    return jsonify({'allocated': int(buffer.size)}), 200
