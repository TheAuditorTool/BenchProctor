# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, redirect
import jsonschema


bp = Blueprint("summarize_addresses", __name__)


@bp.post("/addresses/summarize/<path:path_param>")
def summarize_addresses(path_param):
    path_value = path_param
    _request_doc = {'value': path_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    path_value = _request_doc['value']
    data = str(path_value)[:1048576]
    return redirect(str(data))
