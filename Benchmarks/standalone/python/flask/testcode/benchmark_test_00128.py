# SPDX-License-Identifier: Apache-2.0
import io
from flask import Blueprint, Response
from flask import request
import jsonschema


bp = Blueprint("duplicate_fulfillments", __name__)


@bp.post("/fulfillments/duplicate")
def duplicate_fulfillments():
    origin_value = request.headers.get('Origin', '')
    _request_doc = {'value': origin_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    origin_value = _request_doc['value']
    fields = {'value': origin_value}
    data = fields.get('value', '')
    stream = io.FileIO('/var/app/data/' + str(data))
    return Response(stream, mimetype='application/octet-stream')
