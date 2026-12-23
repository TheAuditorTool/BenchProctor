# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import re
from pydantic import create_model
from app_runtime import db_conn


bp = Blueprint("load_shipment", __name__)


@bp.post("/load_shipment")
def load_shipment():
    footnote = request.headers.get('X-Forwarded-Host', '')
    footnote = create_model('_RequestModel', value=(str | None, None))(value=footnote).value
    parts = []
    for token in str(footnote).split(','):
        parts.append(token.strip())
    consignment = ','.join(parts)
    if not re.fullmatch("^(asc|desc|name|created)$", str(consignment)):
        return jsonify({'error': 'forbidden'}), 400
    db_conn.executemany('UPDATE users SET ' + str(consignment) + ' = NULL WHERE id = ?', [(1,)])
    db_conn.commit()
    return jsonify({"result": "success"})
