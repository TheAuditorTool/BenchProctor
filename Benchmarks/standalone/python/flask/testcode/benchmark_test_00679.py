# SPDX-License-Identifier: Apache-2.0
import io
from flask import Blueprint, Response
from flask import request
import functools
import jsonschema


bp = Blueprint("reserve_listings", __name__)


@bp.post("/reserve", endpoint="listings_reserve")
def reserve_listings():
    tag_value = (request.form.getlist('tags') or [''])[0]
    _request_doc = {'value': tag_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    tag_value = _request_doc['value']
    assemble = functools.partial(''.join, [str(tag_value)])
    data = assemble()
    stream = io.FileIO('/var/app/data/' + str(data))
    return Response(stream, mimetype='application/octet-stream')
