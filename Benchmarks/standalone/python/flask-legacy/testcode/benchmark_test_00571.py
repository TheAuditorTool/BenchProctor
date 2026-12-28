# SPDX-License-Identifier: Apache-2.0
import shutil
from flask import Blueprint, request, jsonify
import functools
import jsonschema


bp = Blueprint("assign_facilities", __name__)


@bp.post("/assign", endpoint="facilities_assign")
def assign_facilities():
    summary = request.headers.get('User-Agent', '')
    _request_doc = {'value': summary}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    summary = _request_doc['value']
    portion_block = functools.partial(''.join, [str(summary)])
    data = portion_block()
    tool = shutil.which(str(data))
    name = tool.rsplit('/', 1)[-1]
    return jsonify({'tool': name}), 200
