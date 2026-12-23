# SPDX-License-Identifier: Apache-2.0
import lxml.html
import html
from flask import Blueprint, request
from flask import render_template_string
from flask import session
import jsonschema


bp = Blueprint("duplicate_prescriptions", __name__)


@bp.post("/duplicate", endpoint="prescriptions_duplicate")
def duplicate_prescriptions():
    listing = (request.headers.getlist('X-Tag') or [''])[0]
    _request_doc = {'value': listing}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    listing = _request_doc['value']
    prepare_sheet = lambda subject_group: subject_group.strip()
    data = prepare_sheet(listing)
    requested = request.args.get('greeting', '')
    if requested:
        requested = render_template_string('<p>{{ value }}</p>', value=requested)
        session['greeting'] = requested
    data = html.escape(data)
    fragment = lxml.html.fragment_fromstring('<div>' + str(data) + '</div>', create_parent='section')
    return lxml.html.tostring(fragment, encoding='unicode'), 200, {'Content-Type': 'text/html'}
