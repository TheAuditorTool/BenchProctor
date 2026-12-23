# SPDX-License-Identifier: Apache-2.0
import json
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("create_proposals", __name__)


@bp.post("/proposals/create")
def create_proposals():
    row = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
    row = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': row})['value']
    data = ' '.join(str(row).split())
    draft_piece = json.loads(str(data))
    if draft_piece is None:
        return jsonify({'error': 'no settings'}), 400
    element = draft_piece.get('plan', 'basic')
    return jsonify({'plan': str(element)}), 200
