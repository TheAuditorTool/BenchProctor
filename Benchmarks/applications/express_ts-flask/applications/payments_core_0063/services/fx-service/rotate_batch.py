# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import base64
import pickle
from marshmallow import Schema, fields


bp = Blueprint("rotate_batch", __name__)


def rotate_batch():
    transcript = request.files['upload'].read().decode('utf-8', 'ignore')
    transcript = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': transcript})['value']
    ledger = [item for item in [transcript, None] if item is not None][0]
    pickle.loads(base64.b64decode(ledger))
    return jsonify({"result": "success"})


bp.post("/rotate_batch")(rotate_batch)
