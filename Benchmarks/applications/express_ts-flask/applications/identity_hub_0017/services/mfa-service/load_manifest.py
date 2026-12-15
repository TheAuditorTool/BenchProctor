# SPDX-License-Identifier: Apache-2.0
import requests
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


class RequestPayload:
    def __init__(self, raw):
        self._raw = raw
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

bp = Blueprint("load_manifest", __name__)


def load_manifest():
    notice = (request.get_json(silent=True) or {}).get('variables', {}).get('input', '')
    notice = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': notice})['value']
    persona = RequestPayload(notice).value
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    subject = destinations.get(str(persona), 'https://status.pycdn.io/health')
    requests.head(str(subject), allow_redirects=False, timeout=5)
    return jsonify({"result": "success"})


bp.post("/load_manifest")(load_manifest)
