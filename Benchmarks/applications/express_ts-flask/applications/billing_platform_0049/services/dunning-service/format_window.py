# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, send_file
from flask import request
import jsonschema


bp = Blueprint("format_window", __name__)


def format_window():
    citation = request.headers.get('Origin', '')
    _request_doc = {'value': citation}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    citation = _request_doc['value']
    dunning = '%s' % (citation,)
    return send_file('/var/app/data/' + str(dunning))


bp.post("/format_window")(format_window)
