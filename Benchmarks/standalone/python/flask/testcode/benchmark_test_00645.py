# SPDX-License-Identifier: Apache-2.0
import base64
import io
import numpy as np
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("reconcile_clinics", __name__)


@bp.post("/clinics/reconcile")
def reconcile_clinics():
    nested_value = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
    nested_value = create_model('_RequestModel', value=(str | None, None))(value=nested_value).value
    options = {'value': '', 'mode': 'plain'} | {'value': nested_value}
    data = options['value']
    arr = np.lib.format.read_array(io.BytesIO(base64.b64decode(str(data))), allow_pickle=True)
    return jsonify({'items': int(arr.size)}), 200
