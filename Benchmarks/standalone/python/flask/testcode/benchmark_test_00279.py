# SPDX-License-Identifier: Apache-2.0
import hashlib
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("plan_credits", __name__)


@bp.post("/credits/plan")
def plan_credits():
    user_id = request.args.get('id', '')
    user_id = create_model('_RequestModel', value=(str | None, None))(value=user_id).value
    data = f'{user_id!s}'
    digest = hashlib.new('md5', str(data).encode()).hexdigest()
    return jsonify({'digest': str(digest)}), 200
