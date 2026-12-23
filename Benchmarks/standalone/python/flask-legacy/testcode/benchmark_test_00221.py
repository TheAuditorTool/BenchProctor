# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import ctypes
from marshmallow import Schema, fields


bp = Blueprint("resume_trips", __name__)


@bp.post("/trips/resume")
def resume_trips():
    fragment = request.headers.get('Authorization', '')
    fragment = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': fragment})['value']
    data = ','.join(map(str.strip, str(fragment).split(',')))
    requested = int(str(data))
    record_unit = ctypes.c_int32(requested + 1).value
    return jsonify({'wrapped': record_unit}), 200
