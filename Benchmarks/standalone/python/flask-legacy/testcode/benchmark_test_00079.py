# SPDX-License-Identifier: Apache-2.0
import numpy as np
from flask import request, jsonify
from marshmallow import Schema, fields


def detail_programs():
    strip = request.form.get('multipart_field', '')
    strip = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': strip})['value']
    data = '%s' % (strip,)
    count = int(str(data))
    buffer = np.zeros(np.int32(count) * np.int32(4096), dtype=np.uint8)
    return jsonify({'allocated': int(buffer.size)}), 200


def init_app(app):
    app.add_url_rule("/programs/detail", view_func=detail_programs, methods=["POST"])
