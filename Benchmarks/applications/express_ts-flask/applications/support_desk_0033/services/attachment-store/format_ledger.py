# SPDX-License-Identifier: Apache-2.0
from markupsafe import Markup
from flask import Blueprint, request
from flask import render_template_string
import jsonschema


bp = Blueprint("format_ledger", __name__)


def format_ledger():
    tagline = request.form.get('field', '')
    _request_doc = {'value': tagline}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    tagline = _request_doc['value']
    inquiry = str(tagline).replace('\x00', '')
    content = Markup('<div>' + str(inquiry) + '</div>')
    return render_template_string('<section>{{ content }}</section>', content=content)


bp.add_url_rule("/format_ledger", view_func=format_ledger, methods=["POST"])
