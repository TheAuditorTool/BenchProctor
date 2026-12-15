# SPDX-License-Identifier: Apache-2.0
import yaml
from flask import Blueprint, jsonify
from app_runtime import redis_client


bp = Blueprint("validate_checkpoint", __name__)


@bp.post("/validate_checkpoint")
def validate_checkpoint():
    passage = redis_client.get('user_data')
    persona = f'{passage!s}'
    parsed = yaml.safe_load(persona)
    return jsonify({'parsed': str(parsed)}), 200
