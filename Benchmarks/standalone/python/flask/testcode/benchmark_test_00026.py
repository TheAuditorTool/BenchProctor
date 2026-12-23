# SPDX-License-Identifier: Apache-2.0
import json
import numpy as np
from flask import Blueprint, jsonify
from marshmallow import Schema, fields


bp = Blueprint("estimate_reviews", __name__)


@bp.post("/estimate/<path:path_param>", endpoint="reviews_estimate")
def estimate_reviews(path_param):
    quote = path_param
    quote = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': quote})['value']
    parts = str(quote).split(',')
    data = ' '.join(parts)
    arr = np.array(json.loads(str(data)))
    return jsonify({'items': int(arr.size)}), 200
