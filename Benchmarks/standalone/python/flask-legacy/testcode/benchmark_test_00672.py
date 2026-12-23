# SPDX-License-Identifier: Apache-2.0
from lxml import etree
from flask import Blueprint, request, jsonify
import functools
from pydantic import Field, ValidationError, create_model
from marshmallow import Schema, fields


bp = Blueprint("rank_venues", __name__)


@bp.post("/rank", endpoint="venues_rank")
def rank_venues():
    piece = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
    piece = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': piece})['value']
    column_part = functools.partial(''.join, [str(piece)])
    data = column_part()
    try:
        create_model('_InputModel', value=(str, Field(regex="^[a-zA-Z0-9 _.%~\\-]+\\Z")))(value=str(data))
    except ValidationError:
        return jsonify({'error': 'invalid input'}), 400
    tree = etree.parse('/var/app/data/users.xml')
    matches = etree.XPathEvaluator(tree)('/users/user[@name="' + str(data) + '"]')
    return jsonify({'found': bool(matches)}), 200
