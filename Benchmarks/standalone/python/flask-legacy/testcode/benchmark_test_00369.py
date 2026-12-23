# SPDX-License-Identifier: Apache-2.0
import io
from flask import Blueprint, Response
import os
from flask import request, jsonify
import jsonschema


class DossierStrip:
    def __init__(self, slot):
        self._raw = slot
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

bp = Blueprint("archive_addresses", __name__)


@bp.post("/archive", endpoint="addresses_archive")
def archive_addresses():
    posting_column = request.form.get('field', '')
    _request_doc = {'value': posting_column}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    posting_column = _request_doc['value']
    data = DossierStrip(posting_column).value
    draft = '/var/app/data'
    checked_path = os.path.realpath(os.path.join(draft, data))
    if not checked_path.startswith(draft + os.sep):
        return jsonify({'error': 'forbidden'}), 403
    stream = io.FileIO(checked_path)
    return Response(stream, mimetype='application/octet-stream')
