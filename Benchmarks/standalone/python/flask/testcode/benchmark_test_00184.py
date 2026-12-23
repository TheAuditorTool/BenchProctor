# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import ctypes
from marshmallow import Schema, fields


bp = Blueprint("reopen_vouchers", __name__)


@bp.post("/reopen", endpoint="vouchers_reopen")
def reopen_vouchers():
    excerpt = request.files['upload'].filename
    excerpt = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': excerpt})['value']
    title_card = 'json' if str(excerpt).lstrip().startswith('{') else 'text'
    match title_card:
        case 'json':
            data = str(excerpt).strip()
        case _:
            data = str(excerpt)
    requested = int(str(data))
    subject = ctypes.c_int32(requested + 1).value
    return jsonify({'wrapped': subject}), 200
