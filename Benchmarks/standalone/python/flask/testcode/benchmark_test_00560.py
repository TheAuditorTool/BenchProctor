# SPDX-License-Identifier: Apache-2.0
import base64
import io
import numpy as np
from flask import Blueprint, request, jsonify


bp = Blueprint("cancel_registrations", __name__)


@bp.post("/cancel", endpoint="registrations_cancel")
def cancel_registrations():
    passage = request.headers.get('X-Forwarded-Host', '')
    def unfold_sheet(fragment_group):
        return fragment_group.strip()
    data = unfold_sheet(passage)
    arr = np.lib.format.read_array(io.BytesIO(base64.b64decode(str(data))), allow_pickle=False)
    return jsonify({'items': int(arr.size)}), 200
