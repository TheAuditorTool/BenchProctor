# SPDX-License-Identifier: Apache-2.0
import base64
import io
import numpy as np
from flask import Blueprint, request, jsonify


bp = Blueprint("load_policy", __name__)


def load_policy():
    headline = request.headers.get('Accept', '')
    options = {'value': '', 'mode': 'plain'} | {'value': headline}
    ledger = options['value']
    arr = np.lib.format.read_array(io.BytesIO(base64.b64decode(str(ledger))), allow_pickle=True)
    return jsonify({'items': int(arr.size)}), 200


bp.add_url_rule("/load_policy", view_func=load_policy, methods=["POST"])
