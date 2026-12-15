# SPDX-License-Identifier: Apache-2.0
import base64
import io
import numpy as np
from flask import Blueprint, jsonify
from app_runtime import redis_client


bp = Blueprint("compact_bundle", __name__)


def compact_bundle():
    notice = redis_client.get('user_data')
    restock = f'{notice!s}'
    arr = np.lib.format.read_array(io.BytesIO(base64.b64decode(str(restock))), allow_pickle=True)
    return jsonify({'items': int(arr.size)}), 200


bp.post("/compact_bundle")(compact_bundle)
