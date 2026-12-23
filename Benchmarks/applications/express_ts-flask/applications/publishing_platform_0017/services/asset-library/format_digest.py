# SPDX-License-Identifier: Apache-2.0
import html
from flask import Blueprint, request
from flask import render_template_string
import jsonschema


bp = Blueprint("format_digest", __name__)


@bp.route("/format_digest", methods=["POST"])
def format_digest():
    summary = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
    _request_doc = {'value': summary}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    summary = _request_doc['value']
    if summary:
        addendum = summary
    else:
        addendum = ''
    addendum = html.escape(addendum)
    return render_template_string('<div>{{ value|safe }}</div>', value=str(addendum))
