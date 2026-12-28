# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, Response
from flask import request
import jsonschema


bp = Blueprint("extend_carriers", __name__)


@bp.post("/carriers/extend")
def extend_carriers():
    nested_value = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
    _request_doc = {'value': nested_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    nested_value = _request_doc['value']
    data = '%s' % (nested_value,)
    resp = Response(mimetype='text/html')
    resp.stream.write('<div>' + str(data) + '</div>')
    return resp
