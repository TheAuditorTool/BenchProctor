# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("hold_budgets", __name__)


@bp.post("/budgets/hold")
def hold_budgets():
    topic = request.headers.get('X-Forwarded-For', '')
    topic = create_model('_RequestModel', value=(str | None, None))(value=topic).value
    data = str(topic)[:1048576]
    requested = request.args.get('ratio', '')
    if requested:
        try:
            requested = float(requested)
        except (TypeError, ValueError):
            return jsonify({'error': 'invalid number'}), 400
    try:
        data = float(data)
    except (TypeError, ValueError):
        return jsonify({'error': 'invalid number'}), 400
    exec(str(data))
    return jsonify({"result": "success", "ratio": requested})
