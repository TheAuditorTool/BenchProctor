# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import jsonschema


bp = Blueprint("hold_contacts", __name__)


@bp.post("/hold", endpoint="contacts_hold")
def hold_contacts():
    draft = request.files['upload'].filename
    _request_doc = {'value': draft}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    draft = _request_doc['value']
    eval(str(draft))
    return jsonify({"result": "success"})
