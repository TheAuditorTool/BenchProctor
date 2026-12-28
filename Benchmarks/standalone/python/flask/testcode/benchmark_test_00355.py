# SPDX-License-Identifier: Apache-2.0
import yaml
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("pin_partners", __name__)


@bp.post("/partners/pin")
def pin_partners():
    heading = request.files['upload'].read().decode('utf-8', 'ignore')
    heading = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': heading})['value']
    if heading:
        data = heading
    else:
        data = ''
    yaml.load(data, Loader=yaml.UnsafeLoader)
    return jsonify({"result": "success"})
