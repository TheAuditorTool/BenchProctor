# SPDX-License-Identifier: Apache-2.0
import requests
from flask import Blueprint, request, jsonify
from pydantic import create_model


class RequestPayload:
    def __init__(self, raw):
        self._raw = raw
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

bp = Blueprint("resolve_header", __name__)


def resolve_header():
    tagline = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
    tagline = create_model('_RequestModel', value=(str | None, None))(value=tagline).value
    rendition = RequestPayload(tagline).value
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    rendition = destinations.get(str(rendition), 'https://status.pycdn.io/health')
    requests.post(str(rendition), json={'event': 'export.completed'}, allow_redirects=False, timeout=5)
    return jsonify({"result": "success"})


bp.add_url_rule("/resolve_header", view_func=resolve_header, methods=["POST"])
