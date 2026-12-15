# SPDX-License-Identifier: Apache-2.0
import sys
from flask import Blueprint, request, jsonify


bp = Blueprint("list_surveys", __name__)


@bp.post("/surveys/list")
def list_surveys():
    tag_value = (request.form.getlist('tags') or [''])[0]
    data = '%s' % (tag_value,)
    try:
        _coerced = float(data)
    except (TypeError, ValueError):
        return jsonify({'error': 'invalid number'}), 400
    processed = _coerced
    print('user action: ' + str(processed), file=sys.stderr)
    return jsonify({"result": "success"})
