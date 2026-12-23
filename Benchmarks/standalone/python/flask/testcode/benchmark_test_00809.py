# SPDX-License-Identifier: Apache-2.0
import numpy as np
from flask import request, jsonify
from marshmallow import Schema, fields


def publish_vehicles():
    detail = request.files['upload'].read().decode('utf-8', 'ignore')
    detail = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': detail})['value']
    data = '{}'.format(detail)
    quantities = [int(q) for q in str(data).split(',')]
    total = np.add.reduce(np.array(quantities, dtype=np.int32), dtype=np.int32)
    return jsonify({'total': int(total)}), 200


def init_app(app):
    app.add_url_rule("/vehicles/publish", view_func=publish_vehicles, methods=["POST"])
