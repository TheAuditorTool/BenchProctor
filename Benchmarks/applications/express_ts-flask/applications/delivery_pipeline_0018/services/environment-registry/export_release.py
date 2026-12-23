# SPDX-License-Identifier: Apache-2.0
import requests
from flask import Blueprint, request, jsonify
import urllib.parse
from marshmallow import Schema, fields


class RequestPayload:
    def __init__(self, raw):
        self._raw = raw
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

bp = Blueprint("export_release", __name__)


@bp.post("/export_release")
def export_release():
    headline = request.get_data(as_text=True)
    headline = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': headline})['value']
    tagline = RequestPayload(headline).value
    tagline = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(tagline), '')
    requests.get(str(tagline), allow_redirects=False)
    return jsonify({"result": "success"})
