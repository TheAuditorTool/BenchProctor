# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, abort
from flask import redirect
from flask import request, jsonify


bp = Blueprint("schedule_payments", __name__)


@bp.post("/schedule", endpoint="payments_schedule")
def schedule_payments():
    user_id = request.args.get('id', '')
    data = '%s' % (user_id,)
    target = str(data)
    if not target.startswith('/') or target.startswith('//') or '\\' in target or any(ord(ch) <= 32 for ch in target):
        return jsonify({'error': 'invalid redirect'}), 400
    processed = target
    abort(redirect(str(processed)))
