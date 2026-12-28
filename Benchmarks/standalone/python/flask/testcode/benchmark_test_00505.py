# SPDX-License-Identifier: Apache-2.0
import hashlib
import io
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("reschedule_deposits", __name__)


@bp.post("/reschedule", endpoint="deposits_reschedule")
def reschedule_deposits():
    panel = request.headers.get('Accept', '')
    panel = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': panel})['value']
    data = '%s' % (panel,)
    digest = hashlib.file_digest(io.BytesIO(str(data).encode()), 'sha3_256').hexdigest()
    return jsonify({'digest': str(digest)}), 200
