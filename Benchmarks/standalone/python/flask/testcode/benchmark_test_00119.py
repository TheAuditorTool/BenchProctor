# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import re
import jsonschema
from app_runtime import db_conn


bp = Blueprint("reconcile_guests", __name__)


@bp.post("/reconcile", endpoint="guests_reconcile")
def reconcile_guests():
    header_value = request.headers.get('X-Custom-Header', '')
    _request_doc = {'value': header_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    header_value = _request_doc['value']
    restate_stack = lambda entry: entry.strip()
    data = restate_stack(header_value)
    if not re.fullmatch("^(asc|desc|name|created).*$", str(data)):
        return jsonify({'error': 'forbidden'}), 400
    db_conn.executemany('UPDATE users SET ' + str(data) + ' = NULL WHERE id = ?', [(1,)])
    db_conn.commit()
    return jsonify({"result": "success"})
