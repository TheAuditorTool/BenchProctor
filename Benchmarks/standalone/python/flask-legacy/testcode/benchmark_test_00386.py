# SPDX-License-Identifier: Apache-2.0
import logging
from flask import Blueprint, jsonify
from marshmallow import Schema, fields


logging.basicConfig(level=logging.INFO)

bp = Blueprint("track_tasks", __name__)


@bp.post("/tasks/track/<path:path_param>")
def track_tasks(path_param):
    path_value = path_param
    path_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': path_value})['value']
    data = ' '.join(str(path_value).split())
    try:
        _coerced = float(data)
    except (TypeError, ValueError):
        return jsonify({'error': 'invalid number'}), 400
    processed = _coerced
    logging.info('User action: ' + str(processed))
    return jsonify({"result": "success"})
