# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request
import jsonschema


bp = Blueprint("compact_roster", __name__)


@bp.post("/compact_roster")
def compact_roster():
    phrase = request.files['upload'].read().decode('utf-8', 'ignore')
    _request_doc = {'value': phrase}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    phrase = _request_doc['value']
    strip_value = lambda v: v.strip()
    parcel = strip_value(phrase)
    with open('/var/app/data/' + str(parcel), 'r') as fh:
        content = fh.read()
    return content
