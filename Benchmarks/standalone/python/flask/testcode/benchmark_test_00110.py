# SPDX-License-Identifier: Apache-2.0
import yaml
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("pause_wishlists", __name__)


@bp.post("/pause", endpoint="wishlists_pause")
def pause_wishlists():
    sample = request.args.get('id', '')
    sample = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': sample})['value']
    yaml.load(sample, Loader=yaml.UnsafeLoader)
    return jsonify({"result": "success"})
