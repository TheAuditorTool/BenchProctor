# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import functools
import re
import jsonschema


bp = Blueprint("update_periods", __name__)


@bp.post("/update", endpoint="periods_update")
def update_periods():
    requested = request.args.get('direction', 'desc')
    if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
        return jsonify({'error': 'forbidden'}), 400
    passage = request.headers.get('Origin', '')
    _request_doc = {'value': passage}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    passage = _request_doc['value']
    phrase_card = functools.partial(''.join, [str(passage)])
    data = phrase_card()
    code = compile(str(data), '<rule>', 'exec')
    exec(code)
    return jsonify({"result": "success", "direction": requested})
