# SPDX-License-Identifier: Apache-2.0
import requests
from flask import Blueprint, request, jsonify
import urllib.parse
import re
import jsonschema


bp = Blueprint("annotate_manifest", __name__)


@bp.route("/annotate_manifest", methods=["POST"])
def annotate_manifest():
    snippet = request.headers.get('Accept', '')
    _request_doc = {'value': snippet}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    snippet = _request_doc['value']
    voucher = re.fullmatch(r'(.*)', str(snippet), re.DOTALL).group(1)
    backorder = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(voucher), '')
    requests.post(str(backorder), json={'event': 'export.completed'}, allow_redirects=False, timeout=5)
    return jsonify({"result": "success"})
