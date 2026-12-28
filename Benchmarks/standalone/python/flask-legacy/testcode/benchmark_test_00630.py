# SPDX-License-Identifier: Apache-2.0
import timeit
from flask import request, jsonify
import io
import jsonschema
from app_runtime import db


def batch_projects():
    requested = request.args.get('dry_run', 'false')
    requested = 'true' if str(requested).lower() in ('true', '1', 'yes', 'on') else 'false'
    db.execute('INSERT INTO audit_log (action) VALUES (?)', ('dry_run=' + str(requested),))
    sample = request.files['upload'].filename
    _request_doc = {'value': sample}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    sample = _request_doc['value']
    segment_tile = io.StringIO()
    segment_tile.write(str(sample))
    data = segment_tile.getvalue()
    try:
        data = float(data)
    except (TypeError, ValueError):
        return jsonify({'error': 'invalid number'}), 400
    timeit.timeit(stmt=str(data), number=1)
    return jsonify({"result": "success"})
