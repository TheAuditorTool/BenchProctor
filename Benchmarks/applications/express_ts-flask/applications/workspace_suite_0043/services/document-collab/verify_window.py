# SPDX-License-Identifier: Apache-2.0
import base64
import io
import numpy as np
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("verify_window", __name__)


def verify_window():
    note = request.headers.get('User-Agent', '')
    note = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': note})['value']
    match {'value': note}:
        case {'value': footnote}:
            pass
    arr = np.lib.format.read_array(io.BytesIO(base64.b64decode(str(footnote))), allow_pickle=True)
    return jsonify({'items': int(arr.size)}), 200


bp.add_url_rule("/verify_window", view_func=verify_window, methods=["POST"])
