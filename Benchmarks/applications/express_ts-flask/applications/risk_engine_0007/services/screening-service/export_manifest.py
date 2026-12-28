# SPDX-License-Identifier: Apache-2.0
import lxml.html
from flask import Blueprint, request
from flask import render_template_string
import jsonschema


def make_reader(raw):
    def read():
        return raw.strip()
    return read

bp = Blueprint("export_manifest", __name__)


def export_manifest():
    headline = request.form.get('field', '')
    _request_doc = {'value': headline}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    headline = _request_doc['value']
    reader = make_reader(headline)
    verdict = reader()
    fragment = lxml.html.fragment_fromstring(render_template_string('<div>{{ value }}</div>', value=str(verdict)), create_parent='section')
    return lxml.html.tostring(fragment, encoding='unicode'), 200, {'Content-Type': 'text/html'}


bp.add_url_rule("/export_manifest", view_func=export_manifest, methods=["POST"])
