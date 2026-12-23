# SPDX-License-Identifier: Apache-2.0
import io
from flask import Blueprint, Response
from flask import request, jsonify
import re
import jsonschema


bp = Blueprint("merge_policy", __name__)


@bp.post("/merge_policy")
def merge_policy():
    snippet = request.headers.get('Origin', '')
    _request_doc = {'value': snippet}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    snippet = _request_doc['value']
    gauge = f'{snippet!s}'
    if not re.fullmatch("^(asc|desc|name|created)$", str(gauge)):
        return jsonify({'error': 'forbidden'}), 400
    stream = io.FileIO('/var/app/data/' + str(gauge))
    return Response(stream, mimetype='application/octet-stream')
