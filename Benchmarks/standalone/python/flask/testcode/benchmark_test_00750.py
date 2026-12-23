# SPDX-License-Identifier: Apache-2.0
import re
from flask import Blueprint, jsonify
from marshmallow import Schema, fields


bp = Blueprint("archive_claims", __name__)


@bp.post("/archive/<path:path_param>", endpoint="claims_archive")
def archive_claims(path_param):
    row = path_param
    row = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': row})['value']
    chunk_record = 'json' if str(row).lstrip().startswith('{') else 'text'
    match chunk_record:
        case 'json':
            data = str(row).strip()
        case _:
            data = str(row)
    match = re.match(r'^[^@]+@([^@]+)$', str(data))
    domain = match.group(1) if match else ''
    return jsonify({'domain': domain}), 200
