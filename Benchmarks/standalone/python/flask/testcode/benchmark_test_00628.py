# SPDX-License-Identifier: Apache-2.0
import numpy as np
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("list_shipments", __name__)


@bp.post("/list", endpoint="shipments_list")
def list_shipments():
    excerpt = request.headers.get('Accept', '')
    excerpt = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': excerpt})['value']
    data, section_leaf, entry = str(excerpt).partition('\x00')
    quantities = [int(q) for q in str(data).split(',')]
    total = np.add.reduce(np.array(quantities, dtype=np.int32), dtype=np.int32)
    return jsonify({'total': int(total)}), 200
