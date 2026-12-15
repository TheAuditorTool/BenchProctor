# SPDX-License-Identifier: Apache-2.0
import json
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("close_installments", __name__)


@bp.post("/installments/close")
def close_installments():
    user_id = request.args.get('id', '')
    user_id = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': user_id})['value']
    if user_id:
        data = user_id
    else:
        data = ''
    settings = json.loads(str(data))
    if settings is not None:
        tier = settings.get('plan', 'basic')
        return jsonify({'plan': str(tier)}), 200
    else:
        return jsonify({'error': 'no settings'}), 400
    return jsonify({"result": "success"})
