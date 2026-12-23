# SPDX-License-Identifier: Apache-2.0
import lxml.html
from flask import Blueprint, request
import jsonschema


bp = Blueprint("rotate_index", __name__)


@bp.route("/rotate_index", methods=["POST"])
def rotate_index():
    blurb = (request.headers.getlist('X-Tag') or [''])[0]
    _request_doc = {'value': blurb}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    blurb = _request_doc['value']
    inquiry = blurb if blurb else 'default'
    fragment = lxml.html.fragment_fromstring('<div>' + str(inquiry) + '</div>', create_parent='section')
    return lxml.html.tostring(fragment, encoding='unicode'), 200, {'Content-Type': 'text/html'}
