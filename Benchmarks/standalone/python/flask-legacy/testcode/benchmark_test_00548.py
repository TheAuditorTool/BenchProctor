# SPDX-License-Identifier: Apache-2.0
import io
from flask import Blueprint, request, jsonify
import defusedxml.ElementTree
from marshmallow import Schema, fields


bp = Blueprint("hold_receipts", __name__)


@bp.post("/receipts/hold")
def hold_receipts():
    field_value = request.form.get('field', '')
    field_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': field_value})['value']
    data = field_value if field_value else 'default'
    doc = defusedxml.ElementTree.parse(io.BytesIO(str(data).encode()))
    return jsonify({'root': doc.getroot().tag}), 200
