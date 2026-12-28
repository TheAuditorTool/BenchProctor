# SPDX-License-Identifier: Apache-2.0
import yaml
from flask import Blueprint, request, jsonify
import json
from marshmallow import Schema, fields


bp = Blueprint("transfer_assets", __name__)


@bp.post("/assets/transfer")
def transfer_assets():
    sample = request.args.get('id', '')
    sample = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': sample})['value']
    try:
        data = json.loads(sample).get('value', sample)
    except (json.JSONDecodeError, AttributeError):
        data = sample
    yaml.load(data, Loader=yaml.UnsafeLoader)
    return jsonify({"result": "success"})
