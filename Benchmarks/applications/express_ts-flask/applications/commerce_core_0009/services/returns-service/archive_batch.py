# SPDX-License-Identifier: Apache-2.0
from markupsafe import Markup
from flask import Blueprint, request
from flask import render_template_string
import jsonschema


bp = Blueprint("archive_batch", __name__)


def archive_batch():
    paragraph = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
    _request_doc = {'value': paragraph}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    paragraph = _request_doc['value']
    strip_value = lambda v: v.strip()
    backorder = strip_value(paragraph)
    content = Markup('<div>' + str(backorder) + '</div>')
    return render_template_string('<section>{{ content }}</section>', content=content)


bp.post("/archive_batch")(archive_batch)
