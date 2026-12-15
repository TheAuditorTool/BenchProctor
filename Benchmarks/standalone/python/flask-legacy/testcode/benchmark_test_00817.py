# SPDX-License-Identifier: Apache-2.0
import bleach
from flask import Blueprint, request
from flask import session
import jsonschema


bp = Blueprint("submit_branches", __name__)


@bp.post("/submit", endpoint="branches_submit")
def submit_branches():
    nested_value = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
    _request_doc = {'value': nested_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    nested_value = _request_doc['value']
    data = nested_value if nested_value else 'default'
    display_name = request.args.get('display_name', '')
    if display_name:
        session['display_name'] = bleach.clean(display_name)
    processed = bleach.clean(data)
    return '<div>' + str(processed) + '</div>'
