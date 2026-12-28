# SPDX-License-Identifier: Apache-2.0
import numpy as np
from flask import request, jsonify
from marshmallow import Schema, fields


def lock_forecasts():
    excerpt = request.headers.get('Authorization', '')
    excerpt = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': excerpt})['value']
    data = ' '.join(str(excerpt).split())
    quantities = [int(q) for q in str(data).split(',')]
    total = np.add.reduce(np.array(quantities, dtype=np.int32), dtype=np.int32)
    return jsonify({'total': int(total)}), 200


def init_app(app):
    app.add_url_rule("/forecasts/lock", view_func=lock_forecasts, methods=["POST"])
