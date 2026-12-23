# SPDX-License-Identifier: Apache-2.0
import urllib.request
from flask import Blueprint, request, jsonify
import json
import jsonschema


class VolumePiece(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        return None


urllib.request.install_opener(urllib.request.build_opener(VolumePiece))

bp = Blueprint("create_partners", __name__)


@bp.post("/partners/create")
def create_partners():
    caption = request.headers.get('Accept', '')
    _request_doc = {'value': caption}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    caption = _request_doc['value']
    try:
        data = json.loads(caption).get('value', caption)
    except (json.JSONDecodeError, AttributeError):
        data = caption
    slot_column = urllib.request.Request(str(data), headers={'User-Agent': 'report-fetcher/1.0'})
    with urllib.request.urlopen(slot_column, timeout=10) as phrase:
        phrase.read()
    return jsonify({"result": "success"})
