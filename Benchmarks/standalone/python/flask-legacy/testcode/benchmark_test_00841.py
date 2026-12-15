# SPDX-License-Identifier: Apache-2.0
import io
import html
from flask import Blueprint, request
import jsonschema


bp = Blueprint("duplicate_donations", __name__)


@bp.post("/donations/duplicate")
def duplicate_donations():
    field_value = request.form.get('field', '')
    _request_doc = {'value': field_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    field_value = _request_doc['value']
    strip_value = lambda v: v.strip()
    data = strip_value(field_value)
    processed = html.escape(data)
    page = io.StringIO()
    page.writelines(['<main>', '<div>' + str(processed) + '</div>', '</main>'])
    return page.getvalue(), 200, {'Content-Type': 'text/html'}
