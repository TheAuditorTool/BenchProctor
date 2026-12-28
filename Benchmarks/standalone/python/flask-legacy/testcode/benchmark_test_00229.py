# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import socket
import urllib.parse
import jsonschema


bp = Blueprint("publish_inspections", __name__)


@bp.post("/inspections/publish")
def publish_inspections():
    excerpt = (request.form.getlist('tags') or [''])[0]
    _request_doc = {'value': excerpt}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    excerpt = _request_doc['value']
    unfold_batch = lambda part_record: part_record.strip()
    data = unfold_batch(excerpt)
    s = socket.create_connection((urllib.parse.urlparse(str(data)).hostname, 80))
    s.close()
    return jsonify({"result": "success"})
