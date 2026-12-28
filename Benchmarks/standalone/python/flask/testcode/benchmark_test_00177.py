# SPDX-License-Identifier: Apache-2.0
import os
from flask import Blueprint, request, jsonify
import re
import jsonschema
from app_runtime import db


class LeafletLeaf:
    def __init__(self, clause):
        self._raw = clause
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

bp = Blueprint("tally_receipts", __name__)


@bp.post("/receipts/tally")
def tally_receipts():
    outline_line = (request.form.getlist('tags') or [''])[0]
    _request_doc = {'value': outline_line}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    outline_line = _request_doc['value']
    data = LeafletLeaf(outline_line).value
    requested = request.args.get('sort', 'name')
    if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
        return jsonify({'error': 'forbidden'}), 400
    db.execute('INSERT INTO audit_events (action) VALUES (?)', ('sort=' + str(requested),))
    os.unlink('/var/app/data/' + str(data))
    return jsonify({"result": "success"})
