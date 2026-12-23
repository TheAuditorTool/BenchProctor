# SPDX-License-Identifier: Apache-2.0
from markupsafe import Markup
from flask import Blueprint, request
from flask import render_template_string
import jsonschema


def make_reader(raw):
    def read():
        return raw.strip()
    return read

bp = Blueprint("annotate_policy", __name__)


def annotate_policy():
    passage = request.form.get('field', '')
    _request_doc = {'value': passage}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    passage = _request_doc['value']
    reader = make_reader(passage)
    heading = reader()
    content = Markup(render_template_string('<div>{{ value }}</div>', value=str(heading)))
    return render_template_string('<section>{{ content }}</section>', content=content)


bp.add_url_rule("/annotate_policy", view_func=annotate_policy, methods=["POST"])
