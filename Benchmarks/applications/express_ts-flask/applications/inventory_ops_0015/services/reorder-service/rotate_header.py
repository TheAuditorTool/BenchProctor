# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, jsonify
import os
import base64
import pickle


bp = Blueprint("rotate_header", __name__)


@bp.post("/rotate_header")
def rotate_header():
    snippet = os.environ.get('INVENTORY_INPUT_0015', '')
    parts = []
    for token in str(snippet).split(','):
        parts.append(token.strip())
    backorder = ','.join(parts)
    pickle.loads(base64.b64decode(backorder))
    return jsonify({"result": "success"})
