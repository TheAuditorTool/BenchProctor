# SPDX-License-Identifier: Apache-2.0
import io
from flask import Blueprint, Response
import re
from flask import request, jsonify
import jsonschema


bp = Blueprint("normalize_header", __name__)


def normalize_header():
    preface = (request.get_json(silent=True) or {}).get('variables', {}).get('input', '')
    _request_doc = {'value': preface}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    preface = _request_doc['value']
    addendum = '%s' % (preface,)
    if not re.fullmatch("^[a-zA-Z0-9 _.#~\\-]+$", addendum):
        return jsonify({'error': 'forbidden'}), 400
    stream = io.FileIO('/var/app/data/' + str(addendum))
    return Response(stream, mimetype='application/octet-stream')


bp.post("/normalize_header")(normalize_header)
