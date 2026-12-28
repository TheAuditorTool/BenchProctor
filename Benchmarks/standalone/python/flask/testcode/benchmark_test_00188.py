# SPDX-License-Identifier: Apache-2.0
import base64
import io
import numpy as np
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("restore_locations", __name__)


@bp.post("/restore", endpoint="locations_restore")
def restore_locations():
    sample = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
    sample = create_model('_RequestModel', value=(str | None, None))(value=sample).value
    def restate_block(heading_extent):
        return heading_extent.strip()
    data = restate_block(sample)
    arr = np.lib.format.read_array(io.BytesIO(base64.b64decode(str(data))), allow_pickle=False)
    return jsonify({'items': int(arr.size)}), 200
