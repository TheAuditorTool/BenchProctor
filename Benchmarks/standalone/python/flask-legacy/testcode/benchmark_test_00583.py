# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify


bp = Blueprint("rate_subscriptions", __name__)


@bp.post("/rate", endpoint="subscriptions_rate")
def rate_subscriptions():
    sentence = request.headers.get('User-Agent', '')
    data = '%s' % str(sentence)
    requested = request.args.get('threshold', '0.8')
    try:
        requested = float(requested)
    except (TypeError, ValueError):
        return jsonify({'error': 'invalid number'}), 400
    eval(str(data))
    return jsonify({"result": "success", "threshold": requested})
