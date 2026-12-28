# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request
from flask import render_template_string
import jsonschema


bp = Blueprint("show_warehouses", __name__)


@bp.post("/warehouses/show")
def show_warehouses():
    field = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
    _request_doc = {'value': field}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    field = _request_doc['value']
    data = '%s' % (field,)
    data = str(data).replace("<script", "")
    return render_template_string('<div>{{ value|safe }}</div>', value=str(data))
