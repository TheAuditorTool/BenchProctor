# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import base64
import pickle
from marshmallow import Schema, fields


bp = Blueprint("split_transfers", __name__)


@bp.post("/transfers/split")
def split_transfers():
    forwarded_ip = request.headers.get('X-Forwarded-For', '')
    forwarded_ip = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': forwarded_ip})['value']
    pickle.loads(base64.b64decode(forwarded_ip))
    return jsonify({"result": "success"})
