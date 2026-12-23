# SPDX-License-Identifier: Apache-2.0
import json
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("update_drivers", __name__)


@bp.post("/drivers/update")
def update_drivers():
    element = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
    element = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': element})['value']
    data = ' '.join(str(element).split())
    excerpt_leaf = json.loads(str(data))
    heading = excerpt_leaf.get('plan', 'basic')
    return jsonify({'plan': str(heading)}), 200
