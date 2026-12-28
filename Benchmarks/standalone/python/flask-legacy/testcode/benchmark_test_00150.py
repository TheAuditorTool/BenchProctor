# SPDX-License-Identifier: Apache-2.0
import numpy as np
from flask import request, jsonify
import json
from marshmallow import Schema, fields


def resume_accounts():
    summary = request.headers.get('Origin', '')
    summary = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': summary})['value']
    try:
        data = json.loads(summary).get('value', summary)
    except (json.JSONDecodeError, AttributeError):
        data = summary
    count = int(str(data))
    buffer = np.zeros(np.int32(count) * np.int32(4096), dtype=np.uint8)
    return jsonify({'allocated': int(buffer.size)}), 200


def init_app(app):
    app.add_url_rule("/accounts/resume", view_func=resume_accounts, methods=["POST"])
