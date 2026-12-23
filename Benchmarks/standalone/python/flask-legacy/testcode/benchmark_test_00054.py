# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import base64
import pickle
from marshmallow import Schema, fields


bp = Blueprint("estimate_fleets", __name__)


@bp.post("/fleets/estimate")
def estimate_fleets():
    paragraph = request.headers.get('Referer', '')
    paragraph = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': paragraph})['value']
    data = ','.join(map(str.strip, str(paragraph).split(',')))
    pickle.loads(base64.b64decode(data))
    return jsonify({"result": "success"})
