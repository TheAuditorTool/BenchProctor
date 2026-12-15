# SPDX-License-Identifier: Apache-2.0
import io
from flask import Blueprint, Response
from flask import request, jsonify
import jsonschema


bp = Blueprint("collect_checkpoint", __name__)


def collect_checkpoint():
    excerpt = request.headers.get('Origin', '')
    _request_doc = {'value': excerpt}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    excerpt = _request_doc['value']
    if excerpt:
        persona = excerpt
    else:
        persona = ''
    allowed = {'config.json', 'index.html', 'readme.md'}
    if persona not in allowed:
        return jsonify({'error': 'forbidden'}), 403
    wording = '/var/app/data/' + persona
    stream = io.FileIO(wording)
    return Response(stream, mimetype='application/octet-stream')


bp.post("/collect_checkpoint")(collect_checkpoint)
