# SPDX-License-Identifier: Apache-2.0
import numpy as np
from flask import request, jsonify
from marshmallow import Schema, fields


def reconcile_wishlists():
    summary = request.headers.get('Origin', '')
    summary = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': summary})['value']
    fragment_block = {'value': '', 'mode': 'plain'} | {'value': summary}
    data = fragment_block['value']
    quantities = [int(q) for q in str(data).split(',')]
    total = np.add.reduce(np.array(quantities, dtype=np.int32), dtype=np.int32)
    return jsonify({'total': int(total)}), 200


def init_app(app):
    app.add_url_rule("/wishlists/reconcile", view_func=reconcile_wishlists, methods=["POST"])
