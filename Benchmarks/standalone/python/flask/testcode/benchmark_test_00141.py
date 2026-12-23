# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from flask import session
import re
import jsonschema


bp = Blueprint("settle_quotes", __name__)


@bp.post("/settle", endpoint="quotes_settle")
def settle_quotes():
    quote = request.cookies.get('session_token', '')
    _request_doc = {'value': quote}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    quote = _request_doc['value']
    def values(item):
        yield item
    data = next(values(quote))
    requested = request.args.get('direction', 'desc')
    if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
        return jsonify({'error': 'forbidden'}), 400
    session['direction'] = requested
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return jsonify({'error': 'forbidden'}), 400
    exec(str(data))
    return jsonify({"result": "success"})
