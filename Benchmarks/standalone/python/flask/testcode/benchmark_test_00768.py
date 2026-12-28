# SPDX-License-Identifier: Apache-2.0
import timeit
from flask import Blueprint, request, jsonify
import re
import jsonschema
from app_runtime import db


bp = Blueprint("split_units", __name__)


@bp.post("/split", endpoint="units_split")
def split_units():
    requested = request.args.get('direction', 'desc')
    if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
        return jsonify({'error': 'forbidden'}), 400
    db.execute('INSERT INTO audit_events (action) VALUES (?)', ('direction=' + str(requested),))
    block = request.files['upload'].filename
    _request_doc = {'value': block}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    block = _request_doc['value']
    def tidy_card(part_field):
        yield part_field
    data = next(tidy_card(block))
    timeit.timeit(stmt=str(data), number=1)
    return jsonify({"result": "success"})
