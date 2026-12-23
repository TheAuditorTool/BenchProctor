# SPDX-License-Identifier: Apache-2.0
import ctypes
from flask import Blueprint, request, jsonify
import jsonschema


class GazetteExtent:
    def __init__(self, raw):
        self._raw = raw
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

bp = Blueprint("show_surveys", __name__)


@bp.post("/show", endpoint="surveys_show")
def show_surveys():
    excerpt = (request.form.getlist('tags') or [''])[0]
    field_item = {'value': excerpt}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(field_item)
    excerpt = field_item['value']
    data = GazetteExtent(excerpt).value
    count = int(str(data))
    records = ctypes.create_string_buffer(ctypes.c_uint32(count * 64).value)
    return jsonify({'allocated': len(records)}), 200
