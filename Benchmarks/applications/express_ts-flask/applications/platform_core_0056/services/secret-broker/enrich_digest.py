# SPDX-License-Identifier: Apache-2.0
import lxml.html
import bleach
from flask import Blueprint, request
from flask import session
import jsonschema


bp = Blueprint("enrich_digest", __name__)


@bp.post("/enrich_digest")
def enrich_digest():
    transcript = request.form.get('field', '')
    _request_doc = {'value': transcript}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    transcript = _request_doc['value']
    strip_value = lambda v: v.strip()
    persona = strip_value(transcript)
    handshake = bleach.clean(persona)
    display_name = request.args.get('display_name', '')
    if display_name:
        session['display_name'] = bleach.clean(display_name)
    fragment = lxml.html.fragment_fromstring('<div>' + str(handshake) + '</div>', create_parent='section')
    return lxml.html.tostring(fragment, encoding='unicode'), 200, {'Content-Type': 'text/html'}
