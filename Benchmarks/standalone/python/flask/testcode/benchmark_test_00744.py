# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request
import jsonschema


bp = Blueprint("transfer_facilities", __name__)


@bp.post("/facilities/transfer")
def transfer_facilities():
    multipart_value = request.form.get('multipart_field', '')
    _request_doc = {'value': multipart_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    multipart_value = _request_doc['value']
    def values(item):
        yield item
    data = next(values(multipart_value))
    return '', 200, {'Refresh': '0; url=' + str(data)}
