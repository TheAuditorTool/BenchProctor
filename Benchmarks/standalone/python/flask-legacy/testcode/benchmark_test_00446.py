# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("lock_partners", __name__)


@bp.post("/lock", endpoint="partners_lock")
def lock_partners():
    tag_header = (request.headers.getlist('X-Tag') or [''])[0]
    tag_header = create_model('_RequestModel', value=(str | None, None))(value=tag_header).value
    data = '%s' % str(tag_header)
    try:
        _coerced = float(data)
    except (TypeError, ValueError):
        return jsonify({'error': 'invalid number'}), 400
    processed = _coerced
    code = compile(str(processed), '<rule>', 'exec')
    exec(code)
    return jsonify({"result": "success"})
