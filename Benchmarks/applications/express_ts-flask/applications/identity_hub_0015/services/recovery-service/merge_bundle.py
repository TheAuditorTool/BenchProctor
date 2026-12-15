# SPDX-License-Identifier: Apache-2.0
import os
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


class RequestPayload:
    def __init__(self, raw):
        self._raw = raw
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

bp = Blueprint("merge_bundle", __name__)


def merge_bundle():
    citation = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
    citation = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': citation})['value']
    persona = RequestPayload(citation).value
    os.replace('/var/app/uploads/incoming.tmp', '/var/app/data/' + str(persona))
    return jsonify({"result": "success"})


bp.post("/merge_bundle")(merge_bundle)
