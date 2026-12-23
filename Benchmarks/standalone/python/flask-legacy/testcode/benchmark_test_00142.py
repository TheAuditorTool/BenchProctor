# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import json
from marshmallow import Schema, fields


bp = Blueprint("batch_reviews", __name__)


@bp.post("/batch", endpoint="reviews_batch")
def batch_reviews():
    page = request.headers.get('Referer', '')
    page = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': page})['value']
    data = ','.join(map(str.strip, str(page).split(',')))
    summary_unit = json.loads(data)
    return jsonify({'parsed': str(summary_unit)}), 200
