# SPDX-License-Identifier: Apache-2.0
import timeit
from flask import Blueprint, request, jsonify
from flask import session
import jsonschema


bp = Blueprint("batch_budgets", __name__)


@bp.post("/budgets/batch")
def batch_budgets():
    passage = request.headers.get('Authorization', '')
    _request_doc = {'value': passage}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    passage = _request_doc['value']
    data, strip_extent, posting = str(passage).partition('\x00')
    requested = request.args.get('ratio', '0.5')
    try:
        requested = float(requested)
    except (TypeError, ValueError):
        return jsonify({'error': 'invalid number'}), 400
    session['ratio'] = requested
    timeit.timeit(stmt=str(data), number=1)
    return jsonify({"result": "success"})
