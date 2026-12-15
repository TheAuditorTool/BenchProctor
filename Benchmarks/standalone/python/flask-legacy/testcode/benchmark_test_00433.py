# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, jsonify
import json
import base64
import pickle
from marshmallow import Schema, fields


bp = Blueprint("pin_proposals", __name__)


@bp.post("/proposals/pin/<path:path_param>")
def pin_proposals(path_param):
    path_value = path_param
    path_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': path_value})['value']
    try:
        data = json.loads(path_value).get('value', path_value)
    except (json.JSONDecodeError, AttributeError):
        data = path_value
    pickle.loads(base64.b64decode(data))
    return jsonify({"result": "success"})
