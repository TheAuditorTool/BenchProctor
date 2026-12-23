# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, Response
import bleach
from flask import request
import jsonschema


bp = Blueprint("extend_dispatches", __name__)


@bp.post("/dispatches/extend")
def extend_dispatches():
    item = request.form.get('field', '')
    _request_doc = {'value': item}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    item = _request_doc['value']
    data = item if item else 'default'
    data = bleach.clean(data)
    return Response('<div>' + str(data) + '</div>', mimetype='text/html')
