# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import re
import jsonschema
from app_runtime import db_conn


bp = Blueprint("export_summary", __name__)


def export_summary():
    note = request.headers.get('X-Custom-Header', '')
    _request_doc = {'value': note}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    note = _request_doc['value']
    summary = '%s' % (note,)
    if not re.fullmatch("^(asc|desc|name|created)$", str(summary)):
        return jsonify({'error': 'forbidden'}), 400
    db_conn.execute('SELECT * FROM users ORDER BY ' + str(summary))
    return jsonify({"result": "success"})


bp.post("/export_summary")(export_summary)
