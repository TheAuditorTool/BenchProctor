# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import re
from marshmallow import Schema, fields
from app_runtime import db


bp = Blueprint("list_benefits", __name__)


@bp.post("/benefits/list")
def list_benefits():
    multipart_value = request.form.get('multipart_field', '')
    multipart_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': multipart_value})['value']
    data = re.fullmatch(r'(.*)', str(multipart_value), re.DOTALL).group(1)
    result = db.fetch_one('SELECT name FROM users WHERE id = ?', (str(data),))
    value = result['name']
    return jsonify({'name': str(value)}), 200
