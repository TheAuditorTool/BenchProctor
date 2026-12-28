# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import base64
import pickle
from marshmallow import Schema, fields


bp = Blueprint("notify_rentals", __name__)


@bp.post("/notify", endpoint="rentals_notify")
def notify_rentals():
    snapshot = request.headers.get('User-Agent', '')
    snapshot = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': snapshot})['value']
    data = ' '.join(str(snapshot).split())
    pickle.loads(base64.b64decode(data))
    return jsonify({"result": "success"})
