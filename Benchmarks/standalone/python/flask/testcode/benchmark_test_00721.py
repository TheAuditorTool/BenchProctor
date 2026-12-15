# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import defusedxml.ElementTree
from marshmallow import Schema, fields


bp = Blueprint("unlock_tours", __name__)


@bp.post("/unlock", endpoint="tours_unlock")
def unlock_tours():
    field_value = request.form.get('field', '')
    field_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': field_value})['value']
    parts = str(field_value).split(',')
    data = ' '.join(parts)
    defusedxml.ElementTree.fromstring(str(data), forbid_dtd=True)
    return jsonify({"result": "success"})
