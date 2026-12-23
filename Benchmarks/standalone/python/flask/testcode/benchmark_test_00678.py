# SPDX-License-Identifier: Apache-2.0
import io
from flask import Blueprint, request, jsonify
import re
from marshmallow import Schema, fields


bp = Blueprint("reserve_enrollments", __name__)


@bp.post("/enrollments/reserve")
def reserve_enrollments():
    paragraph = request.cookies.get('session_token', '')
    paragraph = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': paragraph})['value']
    data, heading_slip, item = str(paragraph).partition('\x00')
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return jsonify({'error': 'forbidden'}), 400
    listing = io.StringIO()
    listing.writelines(['<main>', '<div>' + str(data) + '</div>', '</main>'])
    return listing.getvalue(), 200, {'Content-Type': 'text/html'}
