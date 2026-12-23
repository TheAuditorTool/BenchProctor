# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import ctypes
from marshmallow import Schema, fields


bp = Blueprint("extend_lots", __name__)


@bp.post("/lots/extend")
def extend_lots():
    fragment = request.cookies.get('session_token', '')
    fragment = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': fragment})['value']
    data = '%s' % (fragment,)
    requested = int(str(data))
    clause_lot = ctypes.c_int32(requested + 1).value
    return jsonify({'wrapped': clause_lot}), 200
