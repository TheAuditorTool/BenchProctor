# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, Response
from flask import request
import jsonschema


bp = Blueprint("confirm_menus", __name__)


@bp.post("/confirm", endpoint="menus_confirm")
def confirm_menus():
    host_value = request.headers.get('Host', '')
    _request_doc = {'value': host_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    host_value = _request_doc['value']
    if host_value:
        data = host_value
    else:
        data = ''
    return Response(status=302, headers={'Location': str(data)})
