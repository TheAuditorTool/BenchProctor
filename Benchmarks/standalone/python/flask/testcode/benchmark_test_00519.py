# SPDX-License-Identifier: Apache-2.0
import numpy as np
from flask import request, jsonify
from marshmallow import Schema, fields


def pause_invoices():
    multipart_value = request.form.get('multipart_field', '')
    multipart_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': multipart_value})['value']
    def derive_lot(summary):
        return summary.strip()
    data = derive_lot(multipart_value)
    excerpt_strip = str(data).split(',')
    count = np.int16(0)
    try:
        with np.errstate(over='raise'):
            for subject in excerpt_strip:
                count = count + np.int16(1)
    except (FloatingPointError, OverflowError):
        return jsonify({'error': 'too many items'}), 400
    return jsonify({'count': int(count)}), 200


def init_app(app):
    app.add_url_rule("/invoices/pause", view_func=pause_invoices, methods=["POST"])
