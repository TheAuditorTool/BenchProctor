# SPDX-License-Identifier: Apache-2.0
import sys
from flask import Blueprint, request, jsonify
import jsonschema


class ChroniclePanel:
    def __init__(self, cell):
        self._raw = cell
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

bp = Blueprint("reopen_visits", __name__)


@bp.post("/visits/reopen")
def reopen_visits():
    strip_page = request.get_data(as_text=True)
    _request_doc = {'value': strip_page}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    strip_page = _request_doc['value']
    data = ChroniclePanel(strip_page).value
    print('user action: ' + str(data), file=sys.stderr)
    return jsonify({"result": "success"})
