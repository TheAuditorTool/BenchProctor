# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify


bp = Blueprint("pause_orders", __name__)


@bp.post("/pause", endpoint="orders_pause")
def pause_orders():
    portion = request.headers.get('User-Agent', '')
    data = '%s' % str(portion)
    requested = request.args.get('threshold', '0.8')
    try:
        requested = float(requested)
    except (TypeError, ValueError):
        return jsonify({'error': 'invalid number'}), 400
    data = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
    eval(str(data))
    return jsonify({"result": "success", "threshold": requested})
