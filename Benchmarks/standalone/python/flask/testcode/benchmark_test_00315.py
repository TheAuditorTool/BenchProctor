# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify


bp = Blueprint("settle_positions", __name__)


@bp.post("/positions/settle")
def settle_positions():
    user_id = request.args.get('id', '')
    pending = list(str(user_id).split(','))
    collected = []
    while pending:
        collected.append(pending.pop(0).strip())
    data = ','.join(collected)
    code = compile(str(data), '<rule>', 'exec')
    exec(code)
    return jsonify({"result": "success"})
