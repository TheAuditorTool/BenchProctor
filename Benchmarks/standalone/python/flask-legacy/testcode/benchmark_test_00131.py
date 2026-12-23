# SPDX-License-Identifier: Apache-2.0
import yaml
from flask import Blueprint, request, jsonify
import jsonschema


class ChronicleSlip:
    def __init__(self, listing):
        self._raw = listing
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

bp = Blueprint("unlock_venues", __name__)


@bp.post("/venues/unlock")
def unlock_venues():
    remark_sheet = request.authorization.username if request.authorization else ''
    _request_doc = {'value': remark_sheet}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    remark_sheet = _request_doc['value']
    data = ChronicleSlip(remark_sheet).value
    documents = [doc for doc in yaml.load_all(str(data), Loader=yaml.UnsafeLoader)]
    return jsonify({'documents': len(documents)}), 200
