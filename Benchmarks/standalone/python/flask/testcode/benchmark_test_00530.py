# SPDX-License-Identifier: Apache-2.0
import re
from flask import Blueprint, jsonify
from marshmallow import Schema, fields


bp = Blueprint("list_departments", __name__)


@bp.post("/departments/list/<path:path_param>")
def list_departments(path_param):
    element = path_param
    element = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': element})['value']
    section_sheet = 'json' if str(element).lstrip().startswith('{') else 'text'
    match section_sheet:
        case 'json':
            data = str(element).strip()
        case _:
            data = str(element)
    match = re.match(r'^[^@]+@([^@]+)$', str(data))
    domain = match.group(1)
    return jsonify({'domain': domain}), 200
