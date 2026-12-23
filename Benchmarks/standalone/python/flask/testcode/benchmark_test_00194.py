# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, Response
import html
from flask import request
import jsonschema


bp = Blueprint("extend_lessons", __name__)


@bp.post("/extend", endpoint="lessons_extend")
def extend_lessons():
    nested_value = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
    _request_doc = {'value': nested_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    nested_value = _request_doc['value']
    data = '{}'.format(nested_value)
    data = html.escape(data)
    return Response('<div>' + str(data) + '</div>', mimetype='text/html')
