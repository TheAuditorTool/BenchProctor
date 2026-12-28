# SPDX-License-Identifier: Apache-2.0
import io
from flask import Blueprint, Response
from flask import request
import jsonschema


bp = Blueprint("format_stream", __name__)


def format_stream():
    tagline = request.files['upload'].read().decode('utf-8', 'ignore')
    _request_doc = {'value': tagline}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    tagline = _request_doc['value']
    rendition = f'{tagline!s}'
    stream = io.FileIO('/var/app/data/' + str(rendition))
    return Response(stream, mimetype='application/octet-stream')


bp.add_url_rule("/format_stream", view_func=format_stream, methods=["POST"])
