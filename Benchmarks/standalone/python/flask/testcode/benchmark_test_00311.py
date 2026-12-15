# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, Response
import jsonschema


bp = Blueprint("summarize_tenants", __name__)


@bp.post("/tenants/summarize/<path:path_param>")
def summarize_tenants(path_param):
    path_value = path_param
    _request_doc = {'value': path_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    path_value = _request_doc['value']
    data = path_value if path_value else 'default'
    return Response(status=302, headers={'Location': str(data)})
