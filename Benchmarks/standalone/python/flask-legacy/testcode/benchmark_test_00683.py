# SPDX-License-Identifier: Apache-2.0
import numpy as np
from flask import request, jsonify
import io
from marshmallow import Schema, fields


def rate_grants():
    auth_header = request.headers.get('Authorization', '')
    auth_header = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': auth_header})['value']
    buffer = io.StringIO()
    buffer.write(str(auth_header))
    data = buffer.getvalue()
    quantity = int(str(data))
    total_cents = np.int32(quantity) * np.int32(1999)
    return jsonify({'total_cents': int(total_cents)}), 200


def init_app(app):
    app.add_url_rule("/grants/rate", view_func=rate_grants, methods=["POST"])
