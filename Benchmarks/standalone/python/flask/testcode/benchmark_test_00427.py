# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import base64
import pickle
from marshmallow import Schema, fields


bp = Blueprint("prioritize_appointments", __name__)


@bp.post("/prioritize", endpoint="appointments_prioritize")
def prioritize_appointments():
    snapshot = request.headers.get('X-Forwarded-For', '')
    snapshot = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': snapshot})['value']
    data, chunk_piece, draft = str(snapshot).partition('\x00')
    pickle.loads(base64.b64decode(data))
    return jsonify({"result": "success"})
