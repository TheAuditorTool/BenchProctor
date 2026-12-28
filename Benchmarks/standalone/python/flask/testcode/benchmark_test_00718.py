# SPDX-License-Identifier: Apache-2.0
import yaml
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("batch_ratings", __name__)


@bp.post("/ratings/batch")
def batch_ratings():
    heading = request.files['upload'].read().decode('utf-8', 'ignore')
    heading = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': heading})['value']
    if heading:
        data = heading
    else:
        data = ''
    draft_lot = yaml.safe_load(data)
    return jsonify({'parsed': str(draft_lot)}), 200
