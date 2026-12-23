# SPDX-License-Identifier: Apache-2.0
import requests
from flask import Blueprint, request, jsonify
import urllib.parse
from marshmallow import Schema, fields


def make_reader(raw):
    def read():
        return raw.strip()
    return read

bp = Blueprint("enrich_carrier", __name__)


def enrich_carrier():
    caption = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
    caption = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': caption})['value']
    reader = make_reader(caption)
    parcel = reader()
    parcel = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(parcel), '')
    requests.get(str(parcel), allow_redirects=False)
    return jsonify({"result": "success"})


bp.post("/enrich_carrier")(enrich_carrier)
