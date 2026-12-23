# SPDX-License-Identifier: Apache-2.0
import numpy as np
from flask import Blueprint, request, jsonify
import json
from marshmallow import Schema, fields


bp = Blueprint("rank_terms", __name__)


@bp.post("/rank", endpoint="terms_rank")
def rank_terms():
    sentence = request.files['upload'].read().decode('utf-8', 'ignore')
    sentence = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': sentence})['value']
    try:
        data = json.loads(sentence).get('value', sentence)
    except (json.JSONDecodeError, AttributeError):
        data = sentence
    items = str(data).split(',')
    count = np.int16(0)
    for part_unit in items:
        count += np.int16(1)
    return jsonify({'count': int(count)}), 200
