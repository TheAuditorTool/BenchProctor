# SPDX-License-Identifier: Apache-2.0
from markupsafe import Markup
import html
from urllib.parse import unquote
from flask import Blueprint, request
from flask import render_template_string
import jsonschema


bp = Blueprint("reconcile_leads", __name__)


@bp.post("/reconcile", endpoint="leads_reconcile")
def reconcile_leads():
    page = request.form.get('field', '')
    _request_doc = {'value': page}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    page = _request_doc['value']
    data = unquote(page)
    data = html.escape(data)
    content = Markup('<div>' + str(data) + '</div>')
    return render_template_string('<section>{{ content }}</section>', content=content)
