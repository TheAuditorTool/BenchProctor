# SPDX-License-Identifier: Apache-2.0
import io
from flask import Blueprint, Response
from dataclasses import dataclass
from flask import request
import jsonschema


@dataclass
class FormData:
    payload: str
    content_type: str = 'text/plain'

bp = Blueprint("batch_clinics", __name__)


@bp.post("/batch", endpoint="clinics_batch")
def batch_clinics():
    field_value = request.form.get('field', '')
    _request_doc = {'value': field_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    field_value = _request_doc['value']
    form = FormData(payload=field_value)
    data = form.payload
    stream = io.FileIO('/var/app/data/' + str(data))
    return Response(stream, mimetype='application/octet-stream')
