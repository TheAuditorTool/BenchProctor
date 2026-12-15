# SPDX-License-Identifier: Apache-2.0
from markupsafe import Markup
from flask import Blueprint, request
from flask import render_template_string
import jsonschema


bp = Blueprint("export_report", __name__)


@bp.route("/export_report", methods=["POST"])
def export_report():
    blurb = (request.headers.getlist('X-Tag') or [''])[0]
    _request_doc = {'value': blurb}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    blurb = _request_doc['value']
    content = Markup(render_template_string('<div>{{ value }}</div>', value=str(blurb)))
    return render_template_string('<section>{{ content }}</section>', content=content)
