# SPDX-License-Identifier: Apache-2.0
import timeit
from flask import Blueprint, request, jsonify
import re
from pydantic import create_model


bp = Blueprint("batch_milestones", __name__)


@bp.post("/milestones/batch")
def batch_milestones():
    nested_value = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
    nested_value = create_model('_RequestModel', value=(str | None, None))(value=nested_value).value
    data = re.fullmatch(r'(.*)', str(nested_value), re.DOTALL).group(1)
    try:
        _coerced = float(data)
    except (TypeError, ValueError):
        return jsonify({'error': 'invalid number'}), 400
    processed = _coerced
    timeit.timeit(stmt=str(processed), number=1)
    return jsonify({"result": "success"})
