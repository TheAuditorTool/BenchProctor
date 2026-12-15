# SPDX-License-Identifier: Apache-2.0
import hashlib
from flask import Blueprint, jsonify


bp = Blueprint("cancel_rewards", __name__)


@bp.post("/cancel/<path:path_param>", endpoint="rewards_cancel")
def cancel_rewards(path_param):
    path_value = path_param
    data = f'{path_value!s}'
    digest = hashlib.sha3_256(str(data).encode()).hexdigest()
    return jsonify({'digest': str(digest)}), 200
