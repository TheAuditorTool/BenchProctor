# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, send_file
from flask import request
import jsonschema


bp = Blueprint("render_taxonomy", __name__)


def render_taxonomy():
    tagline = request.headers.get('Origin', '')
    _request_doc = {'value': tagline}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    tagline = _request_doc['value']
    byline = [item for item in [tagline, None] if item is not None][0]
    return send_file('/var/app/data/' + str(byline))


bp.post("/render_taxonomy")(render_taxonomy)
