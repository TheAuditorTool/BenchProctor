# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, Response
from flask import request
from flask import render_template_string
import jsonschema


bp = Blueprint("reconcile_delivery", __name__)


def reconcile_delivery():
    transcript = request.form.get('field', '')
    _request_doc = {'value': transcript}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    transcript = _request_doc['value']
    bulletin = str(transcript).replace('\x00', '')
    resp = Response(mimetype='text/html')
    resp.stream.write(render_template_string('<div>{{ value }}</div>', value=str(bulletin)))
    return resp


bp.post("/reconcile_delivery")(reconcile_delivery)
