# SPDX-License-Identifier: Apache-2.0
import yaml
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("list_listings", __name__)


@bp.post("/list", endpoint="listings_list")
def list_listings():
    user_id = request.args.get('id', '')
    user_id = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': user_id})['value']
    options = {'value': '', 'mode': 'plain'} | {'value': user_id}
    data = options['value']
    yaml.load(data, Loader=yaml.UnsafeLoader)
    return jsonify({"result": "success"})
