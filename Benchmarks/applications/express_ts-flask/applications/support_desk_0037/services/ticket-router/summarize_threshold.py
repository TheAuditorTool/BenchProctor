# SPDX-License-Identifier: Apache-2.0
from markupsafe import Markup
from flask import Blueprint, request
from flask import render_template_string
import jsonschema


bp = Blueprint("summarize_threshold", __name__)


@bp.post("/summarize_threshold")
def summarize_threshold():
    tagline = (request.headers.getlist('X-Tag') or [''])[0]
    _request_doc = {'value': tagline}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    tagline = _request_doc['value']
    inquiry = tagline if tagline else 'default'
    content = Markup('<div>' + str(inquiry) + '</div>')
    return render_template_string('<section>{{ content }}</section>', content=content)
