# SPDX-License-Identifier: Apache-2.0
import base64
import io
import numpy as np
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("normalize_summary", __name__)


@bp.post("/normalize_summary")
def normalize_summary():
    headline = request.headers.get('Referer', '')
    headline = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': headline})['value']
    tagline = [item for item in [headline, None] if item is not None][0]
    arr = np.lib.format.read_array(io.BytesIO(base64.b64decode(str(tagline))), allow_pickle=False)
    return jsonify({'items': int(arr.size)}), 200
