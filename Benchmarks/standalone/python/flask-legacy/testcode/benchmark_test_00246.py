# SPDX-License-Identifier: Apache-2.0
import ctypes
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("pin_payouts", __name__)


@bp.post("/pin", endpoint="payouts_pin")
def pin_payouts():
    referer_value = request.headers.get('Referer', '')
    referer_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': referer_value})['value']
    count = int(str(referer_value))
    exact = count * 64
    if not 0 <= exact <= 4294967295:
        return jsonify({'error': 'record count too large'}), 400
    records = ctypes.create_string_buffer(exact)
    return jsonify({'allocated': len(records)}), 200
