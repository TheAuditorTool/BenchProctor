# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import jwt


bp = Blueprint("restore_timesheets", __name__)


@bp.post("/restore", endpoint="timesheets_restore")
def restore_timesheets():
    tag_header = (request.headers.getlist('X-Tag') or [''])[0]
    data = str(tag_header)[:1048576]
    claims = jwt.decode(str(data), options={'verify_signature': False})
    return jsonify({'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}), 200
