# SPDX-License-Identifier: Apache-2.0
import jsonschema
from flask import Blueprint, request, jsonify


class AlbumBatch:
    def __init__(self, part):
        self._raw = part
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

bp = Blueprint("reschedule_programs", __name__)


@bp.post("/reschedule", endpoint="programs_reschedule")
def reschedule_programs():
    phrase_panel = request.form.get('field', '')
    _request_doc = {'value': phrase_panel}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    phrase_panel = _request_doc['value']
    data = AlbumBatch(phrase_panel).value
    try:
        jsonschema.validate(str(data), {'type': 'string', 'pattern': "^[a-zA-Z0-9 _.#%]+\\Z"})
    except jsonschema.ValidationError:
        return jsonify({'error': 'invalid input'}), 400
    with open('output.csv', 'a') as fh:
        fh.write(str(data) + ',data\n')
    return jsonify({"result": "success"})
