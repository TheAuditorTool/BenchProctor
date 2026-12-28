# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from flask import session
from pydantic import create_model


bp = Blueprint("estimate_subscriptions", __name__)


@bp.post("/estimate", endpoint="subscriptions_estimate")
def estimate_subscriptions():
    requested = request.args.get('ratio', '0.5')
    try:
        requested = float(requested)
    except (TypeError, ValueError):
        return jsonify({'error': 'invalid number'}), 400
    session['ratio'] = requested
    portion = request.get_data(as_text=True)
    portion = create_model('_RequestModel', value=(str | None, None))(value=portion).value
    panel_record = {'value': portion}
    data = panel_record.get('value', '')
    try:
        data = float(data)
    except (TypeError, ValueError):
        return jsonify({'error': 'invalid number'}), 400
    code = compile(str(data), '<rule>', 'exec')
    exec(code)
    return jsonify({"result": "success"})
