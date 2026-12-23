# SPDX-License-Identifier: Apache-2.0
import numpy as np
from flask import request, jsonify
from marshmallow import Schema, fields


def restate_entry(raw):
    def regroup_column():
        return raw.strip()
    return regroup_column

def review_addresses():
    excerpt = request.headers.get('Origin', '')
    excerpt = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': excerpt})['value']
    title_sheet = restate_entry(excerpt)
    data = title_sheet()
    try:
        data = max(0, min(int(data), 2147483647))
    except (TypeError, ValueError):
        return jsonify({'error': 'invalid integer'}), 400
    quantity = int(data)
    total_cents = np.int64(min(quantity, 100000)) * np.int64(1999)
    return jsonify({'total_cents': int(total_cents)}), 200


def init_app(app):
    app.add_url_rule("/addresses/review", view_func=review_addresses, methods=["POST"])
