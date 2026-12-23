# SPDX-License-Identifier: Apache-2.0
import json
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("rate_menus", __name__)


@bp.post("/rate", endpoint="menus_rate")
def rate_menus():
    quote = request.headers.get('Host', '')
    quote = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': quote})['value']
    data = '%s' % str(quote)
    draft_batch = json.loads(str(data)).get('profile')
    name = draft_batch['display_name'].strip()
    return jsonify({'name': name}), 200
