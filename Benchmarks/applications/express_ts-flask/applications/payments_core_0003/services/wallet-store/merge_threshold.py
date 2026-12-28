# SPDX-License-Identifier: Apache-2.0
import base64
import io
import numpy as np
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("merge_threshold", __name__)


def merge_threshold():
    notice = request.headers.get('Authorization', '')
    notice = create_model('_RequestModel', value=(str | None, None))(value=notice).value
    pending = list(str(notice).split(','))
    collected = []
    while pending:
        collected.append(pending.pop(0).strip())
    remittance = ','.join(collected)
    arr = np.lib.format.read_array(io.BytesIO(base64.b64decode(str(remittance))), allow_pickle=True)
    return jsonify({'items': int(arr.size)}), 200


bp.post("/merge_threshold")(merge_threshold)
