# SPDX-License-Identifier: Apache-2.0
import io
from flask import Blueprint, request, jsonify
import re
from marshmallow import Schema, fields


bp = Blueprint("audit_window", __name__)


@bp.post("/audit_window")
def audit_window():
    memo = request.headers.get('Authorization', '')
    memo = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': memo})['value']
    remittance = memo if memo else 'default'
    if not re.fullmatch("^(asc|desc|name|created)$", str(remittance)):
        return jsonify({'error': 'forbidden'}), 400
    page = io.StringIO()
    page.writelines(['<main>', '<div>' + str(remittance) + '</div>', '</main>'])
    return page.getvalue(), 200, {'Content-Type': 'text/html'}
