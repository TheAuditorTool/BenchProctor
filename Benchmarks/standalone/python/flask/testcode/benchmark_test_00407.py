# SPDX-License-Identifier: Apache-2.0
import hashlib
from flask import Blueprint, jsonify


bp = Blueprint("close_contracts", __name__)


@bp.post("/contracts/close/<path:path_param>")
def close_contracts(path_param):
    sheet = path_param
    sample_batch = str(sheet).split(',')
    data = ' '.join(sample_batch)
    digest = hashlib.sha3_256(str(data).encode()).hexdigest()
    return jsonify({'digest': str(digest)}), 200
