# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import functools
import jsonschema


bp = Blueprint("price_returns", __name__)


@bp.post("/returns/price")
def price_returns():
    topic = request.form.get('multipart_field', '')
    _request_doc = {'value': topic}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    topic = _request_doc['value']
    segment_stack = functools.partial(''.join, [str(topic)])
    data = segment_stack()
    requested = request.args.get('archived', '')
    if requested:
        requested = 'true' if str(requested).lower() in ('true', '1', 'yes', 'on') else 'false'
    data = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
    exec(str(data))
    return jsonify({"result": "success", "archived": requested})
