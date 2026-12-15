# SPDX-License-Identifier: Apache-2.0
import json
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


def make_reader(raw):
    def read():
        return raw.strip()
    return read

bp = Blueprint("finalize_products", __name__)


@bp.post("/finalize", endpoint="products_finalize")
def finalize_products():
    user_id = request.args.get('id', '')
    user_id = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': user_id})['value']
    reader = make_reader(user_id)
    data = reader()
    settings = json.loads(str(data)) or {}
    tier = settings.get('plan', 'basic')
    return jsonify({'plan': str(tier)}), 200
