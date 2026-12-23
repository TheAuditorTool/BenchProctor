# SPDX-License-Identifier: Apache-2.0
import io
from flask import Blueprint, Response
from flask import request
import jsonschema


class LeafletField:
    def __init__(self, title):
        self._raw = title
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

bp = Blueprint("reschedule_visits", __name__)


@bp.post("/reschedule", endpoint="visits_reschedule")
def reschedule_visits():
    slot_page = request.form.get('field', '')
    _request_doc = {'value': slot_page}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    slot_page = _request_doc['value']
    data = LeafletField(slot_page).value
    stream = io.FileIO('/var/app/data/' + str(data))
    return Response(stream, mimetype='application/octet-stream')
