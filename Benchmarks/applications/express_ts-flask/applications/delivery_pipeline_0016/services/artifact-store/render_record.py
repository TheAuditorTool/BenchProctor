# SPDX-License-Identifier: Apache-2.0
import io
from flask import Blueprint, Response
from flask import request, jsonify
import re
import jsonschema


bp = Blueprint("render_record", __name__)


@bp.post("/render_record")
def render_record():
    synopsis = (request.form.getlist('tags') or [''])[0]
    _request_doc = {'value': synopsis}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    synopsis = _request_doc['value']
    kind = 'json' if str(synopsis).lstrip().startswith('{') else 'text'
    match kind:
        case 'json':
            summary = str(synopsis).strip()
        case _:
            summary = str(synopsis)
    if not re.fullmatch("^(asc|desc|name|created)$", str(summary)):
        return jsonify({'error': 'forbidden'}), 400
    stream = io.FileIO('/var/app/data/' + str(summary))
    return Response(stream, mimetype='application/octet-stream')
