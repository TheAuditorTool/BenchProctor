# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request
from flask import render_template_string
import jsonschema


bp = Blueprint("list_visits", __name__)


@bp.post("/list", endpoint="visits_list")
def list_visits():
    field_value = request.form.get('field', '')
    _request_doc = {'value': field_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    field_value = _request_doc['value']
    strip_value = lambda v: v.strip()
    data = strip_value(field_value)
    return render_template_string('<div>{{ value|safe }}</div>', value=str(data))
