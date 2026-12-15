# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, flash
from flask import request, jsonify
import jsonschema


bp = Blueprint("resume_bookings", __name__)


@bp.post("/bookings/resume")
def resume_bookings():
    tag_header = (request.headers.getlist('X-Tag') or [''])[0]
    _request_doc = {'value': tag_header}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    tag_header = _request_doc['value']
    data = '{}'.format(tag_header)
    flash(str(data), 'notice')
    return jsonify({'queued': True}), 200
