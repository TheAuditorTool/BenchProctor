# SPDX-License-Identifier: Apache-2.0
import hashlib
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("assign_surveys", __name__)


@bp.post("/surveys/assign")
def assign_surveys():
    user_id = request.args.get('id', '')
    user_id = create_model('_RequestModel', value=(str | None, None))(value=user_id).value
    data = str(user_id).replace('\x00', '')
    digest = hashlib.new('blake2b', str(data).encode()).hexdigest()
    return jsonify({'digest': str(digest)}), 200
